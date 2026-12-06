#!/usr/bin/env python3
"""Generate HUD placeholder stills, short videos, and tones. Requires ffmpeg."""

from __future__ import annotations

import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ANTON = ROOT / "fonts" / "Anton-Regular.ttf"
MONO = ROOT / "fonts" / "JetBrainsMono-Regular.ttf"
ART = ROOT / "public" / "media" / "art"
POSTERS = ROOT / "public" / "media" / "posters"
VIDEO = ROOT / "public" / "media" / "video"
AUDIO = ROOT / "public" / "media" / "audio"

INK = "0x12171C"
MAGENTA = "0xFF2F86"
COBALT = "0x2434E6"
CYAN = "0x19D0E2"
PAPER = "0xF4F7FA"
GRID = "0xA9E4EC"


def run(args: list[str]) -> None:
    subprocess.run(args, check=True)


def brackets(width: int, height: int, margin: int = 28, arm: int = 36, thick: int = 4) -> str:
    boxes = [
        (margin, margin, arm, thick),
        (margin, margin, thick, arm),
        (width - margin - arm, margin, arm, thick),
        (width - margin - thick, margin, thick, arm),
        (margin, height - margin - thick, arm, thick),
        (margin, height - margin - arm, thick, arm),
        (width - margin - arm, height - margin - thick, arm, thick),
        (width - margin - thick, height - margin - arm, thick, arm),
    ]
    return ",".join(
        f"drawbox=x={x}:y={y}:w={box_w}:h={box_h}:color={INK}:t=fill" for x, y, box_w, box_h in boxes
    )


def labels(kicker: str, title: str, width: int, height: int) -> str:
    title_size = max(64, min(150, width // 8))
    return ",".join(
        [
            f"drawbox=x=48:y=48:w=320:h=42:color={INK}:t=fill",
            f"drawtext=fontfile='{MONO}':text='{kicker}':fontsize=22:fontcolor=0xF7FBFC:x=64:y=58",
            (
                f"drawtext=fontfile='{ANTON}':text='{title}':fontsize={title_size}:fontcolor={INK}:"
                "x=(w-text_w)/2:y=(h-text_h)/2-20"
            ),
            f"drawtext=fontfile='{MONO}':text='PLACEHOLDER':fontsize=20:fontcolor={INK}:x=48:y={height - 92}",
        ]
    )


def still_filter(width: int, height: int, kicker: str, title: str, accent: str) -> str:
    return ",".join(
        [
            f"drawgrid=width=48:height=48:thickness=1:color={GRID}",
            brackets(width, height),
            f"drawbox=x=36:y={height - 48}:w={width - 72}:h=8:color={accent}:t=fill",
            labels(kicker, title, width, height),
        ]
    )


def video_filter(width: int, height: int, kicker: str, title: str, accent: str) -> str:
    bar_y = int(height * 0.62)
    return ",".join(
        [
            f"drawgrid=width=48:height=48:thickness=1:color={GRID}",
            brackets(width, height),
            f"drawbox=x=40+28*t:y={bar_y}:w=170:h=8:color={accent}:t=fill",
            f"drawbox=x=0:y={height - 14}:w={width}:h=10:color={MAGENTA}:t=fill",
            labels(kicker, title, width, height),
        ]
    )


def make_still(name: str, width: int, height: int, kicker: str, title: str, accent: str) -> None:
    run(
        [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-f",
            "lavfi",
            "-i",
            f"color=c={PAPER}:s={width}x{height}:d=1:r=1",
            "-frames:v",
            "1",
            "-vf",
            still_filter(width, height, kicker, title, accent),
            str(ART / f"{name}.png"),
        ]
    )


def make_video(name: str, width: int, height: int, kicker: str, title: str, accent: str) -> None:
    source = f"color=c={PAPER}:s={width}x{height}:d=4:r=24"
    graph = video_filter(width, height, kicker, title, accent)
    run(
        [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-f",
            "lavfi",
            "-i",
            source,
            "-frames:v",
            "1",
            "-vf",
            graph,
            str(POSTERS / f"{name}.png"),
        ]
    )
    run(
        [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-f",
            "lavfi",
            "-i",
            source,
            "-vf",
            graph,
            "-c:v",
            "libx264",
            "-pix_fmt",
            "yuv420p",
            "-preset",
            "veryfast",
            "-crf",
            "30",
            "-movflags",
            "+faststart",
            "-an",
            str(VIDEO / f"{name}.mp4"),
        ]
    )


def make_tone(name: str, frequency: int) -> None:
    run(
        [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-f",
            "lavfi",
            "-i",
            f"sine=frequency={frequency}:sample_rate=44100:duration=8",
            "-af",
            "afade=t=in:st=0:d=0.05,afade=t=out:st=7.2:d=0.8,volume=0.35",
            "-c:a",
            "aac",
            "-b:a",
            "64k",
            str(AUDIO / f"{name}.m4a"),
        ]
    )


def main() -> None:
    for folder in (ART, POSTERS, VIDEO, AUDIO):
        folder.mkdir(parents=True, exist_ok=True)

    stills = [
        ("frame-01", 900, 1200, "FRAME  01", "HALL", MAGENTA),
        ("frame-02", 1200, 1200, "FRAME  02", "GRID", COBALT),
        ("frame-03", 800, 1280, "FRAME  03", "FIELD", CYAN),
        ("frame-04", 1600, 900, "FRAME  04", "WIDE", MAGENTA),
        ("frame-05", 960, 1280, "FRAME  05", "SIGNAL", COBALT),
        ("frame-06", 1000, 1400, "FRAME  06", "OPEN", MAGENTA),
        ("frame-07", 1400, 1000, "FRAME  07", "COLOR", CYAN),
        ("frame-08", 1000, 1000, "FRAME  08", "STUDIO", COBALT),
    ]
    for item in stills:
        make_still(*item)

    videos = [
        ("hall-vertical", 720, 1280, "9x16  HALL", "HALL", MAGENTA),
        ("grid-vertical", 720, 1280, "9x16  GRID", "GRID", COBALT),
        ("corridor-wide", 1280, 720, "16x9  WIDE", "CORRIDOR", CYAN),
        ("signal-wide", 1280, 720, "16x9  SIGNAL", "SIGNAL", MAGENTA),
    ]
    for item in videos:
        make_video(*item)

    make_tone("signal-01", 392)
    make_tone("signal-02", 494)
    make_tone("signal-03", 330)
    print("placeholders ready")


if __name__ == "__main__":
    main()
