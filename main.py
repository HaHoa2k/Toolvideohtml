"""Module 4: Video Compositing.

Orchestrates the pipeline: for each slide, generate audio (M2) and render an
image (M3), then stitch the results into a single vertical MP4 video.
"""

from pathlib import Path

from moviepy.editor import AudioFileClip, ImageClip, concatenate_videoclips

from m1_data import SLIDES
from m2_audio import generate_audio
from m3_render import render_image

AUDIO_DIR = "output/audio"
IMAGE_DIR = "output/images"
VIDEO_OUTPUT = "output/final_video.mp4"


def build_video(slides=SLIDES, video_output: str = VIDEO_OUTPUT) -> str:
    clips = []

    for slide in slides:
        audio_path = generate_audio(slide["voice_text"], f"{AUDIO_DIR}/{slide['id']}.mp3")
        image_path = render_image(slide, IMAGE_DIR)

        audio_clip = AudioFileClip(audio_path)
        image_clip = ImageClip(image_path).set_duration(audio_clip.duration)
        image_clip = image_clip.set_audio(audio_clip)

        clips.append(image_clip)

    final_clip = concatenate_videoclips(clips, method="compose")

    output_path = Path(video_output)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    final_clip.write_videofile(
        str(output_path), fps=24, codec="libx264", audio_codec="aac"
    )

    return str(output_path)


if __name__ == "__main__":
    build_video()
