"""Pipeline entrypoint.

For each slide: generate audio (M2), then hand the slide data and audio
durations to the Remotion project as props and render the final MP4 with
`remotion render`.
"""

import json
import subprocess
from pathlib import Path

from moviepy import AudioFileClip

from m1_data import SLIDES
from m2_audio import generate_audio

REPO_ROOT = Path(__file__).parent
AUDIO_DIR = REPO_ROOT / "output" / "audio"
PROPS_PATH = REPO_ROOT / "remotion" / "src" / "data" / "slides.json"
VIDEO_OUTPUT = REPO_ROOT / "output" / "final_video.mp4"
FPS = 30
COMPOSITION_ID = "MainVideo"
REMOTION_ENTRY = "src/index.ts"


def build_props(slides=SLIDES) -> list[dict]:
    """Generate audio for each slide and return its Remotion props."""
    props = []
    for slide in slides:
        audio_path = generate_audio(slide["voice_text"], str(AUDIO_DIR / f"{slide['id']}.mp3"))
        duration = AudioFileClip(audio_path).duration
        props.append(
            {
                "id": slide["id"],
                "chinese": slide["chinese"],
                "pinyin": slide["pinyin"],
                "meaning": slide["meaning"],
                # Relative to the Remotion public dir (output/), see remotion.config.ts
                "audioSrc": f"audio/{slide['id']}.mp3",
                "durationInFrames": max(1, round(duration * FPS)),
            }
        )
    return props


def render_video(slides=SLIDES, video_output: Path = VIDEO_OUTPUT) -> str:
    props = build_props(slides)

    PROPS_PATH.parent.mkdir(parents=True, exist_ok=True)
    PROPS_PATH.write_text(
        json.dumps({"slides": props}, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    video_output.parent.mkdir(parents=True, exist_ok=True)

    subprocess.run(
        [
            "npx",
            "remotion",
            "render",
            REMOTION_ENTRY,
            COMPOSITION_ID,
            str(video_output.resolve()),
            f"--props={PROPS_PATH}",
            f"--public-dir={AUDIO_DIR.parent}",
        ],
        check=True,
        cwd=REPO_ROOT / "remotion",
    )

    return str(video_output)


if __name__ == "__main__":
    render_video()
