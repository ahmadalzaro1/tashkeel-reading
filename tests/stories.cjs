const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const path = require('node:path')

async function testStories() {
  const browser = await chromium.launch({
    channel: 'chrome',
    args: [
      '--use-fake-device-for-media-stream',
      '--use-fake-ui-for-media-stream',
      '--use-file-for-fake-audio-capture=' + path.resolve('tests/audio/changed.wav')
    ]
  })
  try {
    const page = await browser.newPage()
    page.setDefaultTimeout(90000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('response', r => {
      if (r.status() >= 400) errors.push(r.url())
    })
    await page.goto('http://127.0.0.1:8783/')
    await page.waitForSelector('body[data-ready=yes]')
    for (const story of ['Salma', 'Omar']) {
      if (story === 'Omar') await page.click('#nextPage')
      await page.evaluate(() => document.querySelector('#picture').decode())
      const words = page.locator('#ref .listen')
      assert.equal(await words.count(), 17)
      await words.first().click()
      await page.waitForFunction(() => player && !player.paused)
      await page.click('#options')
      const response = page.waitForResponse(r => r.url().endsWith('/example'))
      await page.click(story === 'Salma' ? '#alter' : '#clean')
      const result = await (await response).json()
      assert(result.text && result.times.some(Boolean))
      console.log(story, result.text, result.times.filter(Boolean).length)
      await page.waitForSelector('#mic:enabled')
    }
    await page.click('#prevPage')
    await page.click('#mic')
    await page.waitForSelector('.recording')
    await page.waitForTimeout(13200)
    const analysis = page.waitForResponse(r => r.url().endsWith('/run'))
    await page.click('#mic')
    const take = await (await analysis).json()
    assert(take.full.text && take.full.times.some(Boolean))
    await page.waitForSelector('#ref .listen')
    await page.locator('#ref .listen').first().click()
    await page.waitForFunction(() => player && !player.paused)
    assert.deepEqual(errors, [])
    console.log('PASS synthetic microphone, transcription, alignment and replay')
  } finally {
    await browser.close()
  }
}

testStories().catch(error => {
  console.error(error)
  process.exitCode = 1
})
