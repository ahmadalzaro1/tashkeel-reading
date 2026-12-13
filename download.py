"""Fetch only the model and processor files for local inference."""
import hashlib
import os
from pathlib import Path

os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
from huggingface_hub import snapshot_download

checksums = {
    "tashkeel3-full": "e57603d5e54a6b6ad7cb098d0f32910bf53dadbee1ee8549a7572b00caaaed14",
    "asr": "4b59b6cec716eb988ac7e2e519293d42c5ddd6c615f58914849508f6d2bedc14",
}

models = Path(__file__).resolve().parent / "models"
for directory, repository, revision in [
    ("tashkeel3-full", "NAMAA-Space/Cohere-Speech-Tashkeel-3", "a705b758835af534ed92b571f6a57a12ebc08885"),
    ("asr", "CohereLabs/cohere-transcribe-2.0-nano", "bb5db01cc62986c11ea68c7e141ca95a262cc35b"),
]:
    snapshot_download(repository, revision=revision, local_dir=models / directory,
                      allow_patterns=["*.json", "*.txt", "*.safetensors", "*.model", "*.jinja"])
    checkpoint = models / directory / "model.safetensors"
    with checkpoint.open("rb") as stream:
        actual = hashlib.file_digest(stream, "sha256").hexdigest()
    if actual != checksums[directory]:
        raise SystemExit(f"Checksum mismatch for {checkpoint}. Move it aside and retry.")
    print(f"Verified {repository}")
