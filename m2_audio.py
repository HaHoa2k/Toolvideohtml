"""Module 2: Audio Generation.

Converts a slide's voice_text into an MP3 file using the edge-tts CLI.
"""

import subprocess
from pathlib import Path

DEFAULT_VOICE = "vi-VN-HoaiMyNeural"


def generate_audio(text: str, output_path: str, voice: str = DEFAULT_VOICE) -> str:
    """Generate an MP3 file for `text` at `output_path` using edge-tts."""
    output_file = Path(output_path)
    output_file.parent.mkdir(parents=True, exist_ok=True)

    subprocess.run(
        [
            "edge-tts",
            "--voice",
            voice,
            "--text",
            text,
            "--write-media",
            str(output_file),
        ],
        check=True,
        capture_output=True,
    )

    return str(output_file)
