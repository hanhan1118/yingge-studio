import { createEstimator } from './inference'

const scope = self as unknown as DedicatedWorkerGlobalScope
let estimator: Awaited<ReturnType<typeof createEstimator>>
scope.onmessage = async (event) => {
  const { action, image, time } = event.data
  try {
    if (action === 'init') {
      estimator = await createEstimator()
      scope.postMessage({ ready: true })
    } else if (action === 'infer') {
      const people = estimator.infer(image, time)
      scope.postMessage({ people })
    }
  } catch (e) {
    scope.postMessage({ error: String(e) })
  } finally {
    image?.close()
  }
}
