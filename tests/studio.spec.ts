import { expect, test } from '@playwright/test'
import { courses } from '../src/motion/lessons'

declare global {
  interface Window {
    cameraCalls: MediaStreamConstraints[]
    streams: MediaStream[]
  }
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.cameraCalls = []
    window.streams = []
    const media = navigator.mediaDevices
    const get = media.getUserMedia.bind(media)
    media.getUserMedia = async (constraints = {}) => {
      window.cameraCalls.push(constraints)
      const stream = await get(constraints)
      window.streams.push(stream)
      return stream
    }
  })
})

test('all lesson links open on mobile without requesting camera access', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const course of courses) {
    await page.goto('/#practice/' + course.id)
    await expect(page.locator('.lesson-title')).toContainText(course.name)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
    expect(await page.evaluate(() => window.cameraCalls.length)).toBe(0)
  }
})

test('sample shows 12 joints and a phase control without uploads or camera access', async ({
  page,
  baseURL,
}) => {
  const unexpected: string[] = []
  page.on('request', (r) => {
    const u = new URL(r.url())
    if (
      !['blob:', 'data:'].includes(u.protocol) &&
      (u.origin !== new URL(baseURL!).origin || r.method() !== 'GET')
    )
      unexpected.push(r.url())
  })
  await page.goto('/')
  await page.locator('.try').click()
  await expect(page.locator('.camera-main .bones circle')).toHaveCount(12)
  await expect(page.locator('.camera-panel .stat-tag')).toBeVisible()
  await page.locator('.delay-button').click()
  await expect(page.locator('.sample-warning')).toContainText('错拍样例')
  await page.getByLabel('退出样例').click()
  expect(await page.evaluate(() => window.cameraCalls)).toEqual([])
  expect(
    await page.evaluate(() => Object.keys(localStorage).filter((k) => k.endsWith('scores'))),
  ).toEqual([])
  expect(unexpected).toEqual([])
})

test('the simulated camera opens without audio and its tracks stop on close', async ({ page }) => {
  await page.goto('/')
  expect(await page.evaluate(() => window.cameraCalls)).toEqual([])
  await page.locator('.open-camera').click()
  await expect
    .poll(() => page.evaluate(() => window.streams[0]?.getVideoTracks()[0]?.readyState))
    .toBe('live')
  expect(await page.evaluate(() => window.cameraCalls.map((c) => c.audio))).toEqual([false])
  await page.getByLabel('关闭摄像头').click()
  await expect
    .poll(() =>
      page.evaluate(() =>
        window.streams.every((s) => s.getTracks().every((t) => t.readyState === 'ended')),
      ),
    )
    .toBe(true)
})

test('a downloaded production build can infer poses while offline', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
  })
  await page.getByLabel('练习设置').click()
  await page.locator('.offline button').click()
  await expect(page.locator('.offline button')).toContainText('清理缓存', { timeout: 75_000 })
  await context.setOffline(true)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.locator('.try').click()
  await expect(page.locator('.camera-main .bones circle')).toHaveCount(12)
  expect(await page.evaluate(() => window.cameraCalls)).toEqual([])
})

test('static server supports video seeking and rejects data submissions', async ({ request }) => {
  const part = await request.get('/practice.mp4', { headers: { Range: 'bytes=2-13' } })
  expect(part.status()).toBe(206)
  expect((await part.body()).length).toBe(12)
  expect((await request.post('/')).status()).toBe(405)
  expect((await request.get('/package.json')).status()).toBe(404)
})

test('the lion keeps time in front view and yields to skeleton and 3D controls', async ({
  page,
}) => {
  await page.goto('/')
  const cub = page.getByRole('img', { name: '小狮子随节拍点头' })
  await expect(cub).toBeVisible()
  await expect(page.locator('.xiaobang img')).toHaveAttribute('src', '/xiaobang/cover0.webp')
  await page.getByRole('button', { name: '人体比例骨架' }).click()
  await expect(cub).toHaveCount(0)
  await expect(page.locator('.anatomy')).toBeVisible()
  await page.getByRole('button', { name: '人体比例骨架' }).click()
  await page.getByRole('button', { name: '旋转 3D 视角' }).click()
  await expect(page.locator('.xiaobang canvas').last()).toBeVisible()
  await page.getByRole('button', { name: '左侧看示范' }).click()
  await expect(page.getByLabel('左右旋转视角')).toHaveValue('-0.85')
  await page.getByRole('button', { name: '从背面看示范' }).click()
  await expect(page.getByLabel('左右旋转视角')).toHaveValue('3.14')
  await page.getByRole('button', { name: '回正', exact: true }).click()
  await expect(page.getByLabel('左右旋转视角')).toHaveValue('0')
  await expect(cub).toHaveCount(0)
  await page.getByRole('button', { name: '旋转 3D 视角' }).click()
  await expect(cub).toBeVisible()
  await page.locator('.try').click()
  const initial = await cub.evaluate((el) => getComputedStyle(el).backgroundPosition)
  await expect
    .poll(() => cub.evaluate((el) => getComputedStyle(el).backgroundPosition))
    .not.toBe(initial)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(cub).toHaveCSS('background-position', /^0(px|%) 0(px|%)$/)
  expect(await page.evaluate(() => window.cameraCalls.length)).toBe(0)
})

test('the guide presents five distinct views of the dancer', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: '使用指南' }).click()
  await page.getByText('认识小棒 · 五视图', { exact: true }).click()
  const section = page.locator('.xb-showcase')
  for (const label of ['正面', '斜侧', '侧面', '背面', '特写']) {
    const button = section.getByRole('button', { name: label, exact: true })
    await button.click()
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await expect(section.getByRole('img', { name: '小棒 · ' + label })).toBeVisible()
  }
  expect(
    await page.evaluate(async () => {
      const view = new Image()
      view.src = '/xiaobang/views.webp'
      await view.decode()
      return [view.naturalWidth, view.naturalHeight]
    }),
  ).toEqual([3800, 950])
})
