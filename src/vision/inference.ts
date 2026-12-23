import { FilesetResolver, PoseLandmarker } from '@mediapipe/tasks-vision'
import { keep } from './landmarks'

export type RawPoint = [number, number, number]
export type Detected = RawPoint[][]
// Order matches joints. Nothing from head, toes, fingers, or the z-coordinate is retained.
export async function createEstimator() {
  const files = await FilesetResolver.forVisionTasks('/vision')
  const instance = await PoseLandmarker.createFromOptions(files, {
    baseOptions: { modelAssetPath: '/vision/lite.task', delegate: 'CPU' },
    runningMode: 'VIDEO',
    numPoses: 2,
    minPoseDetectionConfidence: 0.53,
    minPosePresenceConfidence: 0.53,
    minTrackingConfidence: 0.5,
    outputSegmentationMasks: false,
  })
  let tick = 0
  return {
    infer(image: HTMLVideoElement | HTMLCanvasElement | ImageBitmap, time?: number): Detected {
      tick = Math.max(tick + 1, Math.round(time ?? performance.now()))
      return instance.detectForVideo(image, tick).landmarks.map((person) =>
        keep.map((i) => {
          const k = person[i]
          return [k.x, k.y, k.visibility ?? 0] as RawPoint
        }),
      )
    },
    close() {
      instance.close()
    },
  }
}
