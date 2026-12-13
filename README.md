# تَشْكِيل | Arabic reading practice

[Watch Salma · 0:56](https://ahmadalzaro1.github.io/tashkeel-reading/videos/Salma.mp4) · [Watch Omar · 1:18](https://ahmadalzaro1.github.io/tashkeel-reading/videos/Omar.mp4)

[جرّب التمرين في المتصفح](https://ahmadalzaro1.github.io/tashkeel-reading/) للاستماع إلى أمثلة اصطناعية. لتسجيل صوتك ومراجعة الكلمات على جهازك، اتبع خطوات التثبيت أدناه.

بعد فتح الصفحة المحلية، اختر «أبدأ القراءة» ثم «انتهيت». اضغط على كلمة لسماع المقطع، وراجع التسجيل الكامل عند الشكّ. من «خيارات» اختر «تسجيلاتي» لمراجعة التفريغ أو «نصّي» لاستخدام فقرة مشكولة من اختيارك. قد يخطئ النموذج في الحركة أو في تحديد بداية الكلمة ونهايتها. القرار للمعلّم.

## Run the two stories shown in the videos

**Salma · وَرَقَةٌ خَضْرَاءُ** opens first. Press the next-page arrow to open **Omar · عُمَرُ يَزُورُ الْقَمَرَ**. Click a word to hear it. Use **أبدأ القراءة** to record, then **انتهيت** to process your reading. Click a word again to hear your own attempt. Recognition varies with the speaker. The [browser replay exercise](https://ahmadalzaro1.github.io/tashkeel-reading/) is a smaller activity using prepared examples. The full storybook needs the local setup below.

## Local setup

Install [uv](https://docs.astral.sh/uv/getting-started/installation/), Git and Chrome. Use a private local folder. The commands below use macOS or Linux. Windows users can substitute `.venv\Scripts\python.exe` for `.venv/bin/python`. Apple silicon uses MPS, other devices use CPU. Windows and Linux remain unverified.

```sh
git clone https://github.com/ahmadalzaro1/tashkeel-reading.git
cd tashkeel-reading
uv venv --python 3.12
uv pip install -r requirements.txt
.venv/bin/python download.py
.venv/bin/python server.py
```

Open [the local book](http://127.0.0.1:8782/) in Chrome. Grant microphone permission when prompted. The first download needs internet. Wait for both checkpoint checks to pass. If interrupted, rerun the download command. Later, run only `.venv/bin/python server.py` from this folder. Stop with Ctrl+C. Try **خيارات → قراءة مع تغيير** on Salma for a synthetic example.

The school pilot estimate is 24–32 GB RAM for CPU use and 10 GB free for installation, with extra storage for recordings and package caches. Allow more space for large PyTorch distributions. The two checkpoints together occupy about 5.3 GB. These estimates are planning targets. The full transcription model alone peaked at 12.38 GiB resident memory in one four-thread CPU test. A dedicated GPU is optional.

[NAMAA Tashkeel-3 Full](https://huggingface.co/NAMAA-Space/Cohere-Speech-Tashkeel-3) transcribes speech with vowel marks. [Cohere Transcribe 2 Nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano) estimates word times. Both model cards list Apache 2.0. The downloads use pinned revisions. Code follows the repository MIT license, Zain follows OFL.txt. Audio examples are synthetic practice prompts.

Microphone takes and transcripts persist under `reading/recordings/` without app encryption. Use a private local folder outside cloud sync. Only record with permission. Keep the recordings and CSV exports private. The server listens on loopback. Review the whole take before acting on an uncertain word, restart or pause. Teachers can edit and exclude uncertain examples. This is a practice tool with no pupil grade.

Run `.venv/bin/python tests/test_listening.py` for alignment checks. [Read the exploratory results](PILOT.md).

## Verification and credits

For the optional browser smoke test, install Node.js and Chrome, run `npm install --no-save --no-package-lock playwright` (or use an existing Playwright installation), then run `SALMA_TEST=1 .venv/bin/python server.py` and `node tests/stories.cjs` in separate terminals. The test uses synthetic microphone input on port 8783.

The Omar excerpt comes from [العربيّة لغتي, Grade 2 exercises, first semester, p. 6](https://minhaji.com/download/9862#page=6). Credit and rights for this excerpt remain with the original publisher. Illustrations were made for the demo. Model weights are downloaded separately.
