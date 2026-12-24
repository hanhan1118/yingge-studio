import { readFileSync, writeFileSync } from 'node:fs'
const read = (file) => readFileSync(file, 'utf8')
const lines = [
  '英歌习舞堂 / Yingge Practice Studio',
  'Project software license',
  read('LICENSE'),
  'Artwork, character designs, choreography, demonstration videos and cultural material have separate rights. See ASSETS.md in the source distribution. Third-party components retain their original terms.',
  'Third-party attribution and software notices',
  '',
  'The Xiaobang dancer and lion cub models were created for this project from a supplied character reference. The training sequences and synthetic practice actor were built for this demonstration. The welcome portrait and courtyard illustrations were generated for it with OpenAI image generation. No referenced television footage, performances, video frames, voice recordings, face images, or program soundtracks are distributed with the site.',
  'Linked sources retain their respective rights. A reference is not an endorsement or an authorization to reproduce third-party material.',
  '',
  'Google LiteRT.js 2.6.0 (@litertjs/core and @litertjs/wasm-utils, including the compatibility WebAssembly runtime), The Google AI Edge Authors, Apache License 2.0. Bundled for browsers without usable WebGL. https://github.com/google-ai-edge/LiteRT',
  'MediaPipe Tasks Vision 0.10.32 and associated WebAssembly runtime, The MediaPipe Authors / Google LLC, Apache License 2.0. Bundled for browser use. https://github.com/google-ai-edge/mediapipe',
  'Pose Landmarker Lite float16/1, Google, unmodified. SHA-256 59929e1d1ee95287735ddd833b19cf4ac46d29bc7afddbbf6753c459690d574a',
  'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',
  'Upstream model card https://storage.googleapis.com/mediapipe-assets/Model%20Card%20BlazePose%20GHUM%203D.pdf (Apache License 2.0). The model estimates human posture and is not medical or cultural certification.',
  read('licenses/Apache-2.0.txt'),
]
for (const name of [
  'react',
  'react-dom',
  'scheduler',
  'three',
  'lucide-react',
  '@fontsource/ma-shan-zheng',
]) {
  const dir = 'node_modules/' + name + '/'
  lines.push(
    '\n===============================================================',
    name + ' ' + JSON.parse(read(dir + 'package.json')).version,
  )
  if (name.includes('zheng'))
    lines.push(
      'Local WOFF subset for the Chinese wordmark and place names. Font originally from Google Fonts. Subsetting by FontTools.',
    )
  lines.push(read(dir + 'LICENSE'))
}
writeFileSync('public/NOTICE.txt', lines.join('\n'))
