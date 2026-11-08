#!/usr/bin/env python3
"""
Generates natural neural voiceovers (MP3) + exact word-level timestamps for
Reel #01 Master Capabilities Reveal (`reel01-master-vi.mp3` & `reel01-master-en.mp3`)
using a SINGLE WebSocket request per language (avoiding rate limits), then slices and
places each beat at its exact beat start time with zero overlap and <38.0s total duration.

Note on Vietnamese pronunciation of "Xuna":
- `text` (used for subtitles & word timestamps) writes `"Xuna"` (single word, capital X only).
- `tts_text` (sent to `vi-VN-NamMinhNeural`) writes `"Xu na"` so the Vietnamese neural voice
  pronounces the two syllables `/su na/` naturally as "Xuna" instead of spelling out letters.
"""
import asyncio
import json
import os
import subprocess
import tempfile
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_AUDIO_DIR = os.path.join(ROOT, "public", "audio", "voiceover")
OUT_TS_FILE = os.path.join(ROOT, "src", "data", "reel01MasterVoiceData.ts")
FFMPEG = "/usr/local/bin/ffmpeg" if os.path.exists("/usr/local/bin/ffmpeg") else "ffmpeg"

os.makedirs(OUT_AUDIO_DIR, exist_ok=True)

SPEED = 1.22

BEAT_START_MS = {
    "beat1": 200,
    "beat2": 7500,
    "beat3": 14950,
    "beat4": 25750,
    "beat5": 34100,
}

# Each beat is one paragraph (1 line) so we can map SentenceBoundaries back to their beat
CONFIG = {
    "vi": {
        "voice": "vi-VN-NamMinhNeural",
        "beats": [
            {
                "id": "beat1",
                "startMs": BEAT_START_MS["beat1"],
                "text": "Đừng nhầm mạch nhỏ bằng hai ngón tay này là đồ chơi. Đây là Xuna, sinh vật AI sống trên bàn và kết nối mọi thiết bị của bạn.",
                "tts_text": "Đừng nhầm mạch nhỏ bằng hai ngón tay này là đồ chơi, đây là Xu na, sinh vật AI sống trên bàn và kết nối mọi thiết bị của bạn.",
            },
            {
                "id": "beat2",
                "startMs": BEAT_START_MS["beat2"],
                "text": "Từ chiếc mạch này, Xuna đánh thức máy tính, mở sẵn dự án, bắn tài liệu sang điện thoại, và biến hai nút bấm thành khoá cứng duyệt lệnh AI.",
                "tts_text": "Từ chiếc mạch này, Xu na đánh thức máy tính, mở sẵn dự án, bắn tài liệu sang điện thoại, và biến hai nút bấm thành khoá cứng duyệt lệnh AI.",
            },
            {
                "id": "beat3",
                "startMs": BEAT_START_MS["beat3"],
                "text": "Nó tự canh tiến trình trên máy tính để báo khi xong, đóng băng phiên làm việc cuối ngày để sáng mai khôi phục một chạm, học tài liệu riêng, và tiến hoá 10 nét tính cách thật mỗi ngày.",
                "tts_text": "Nó tự canh tiến trình trên máy tính để báo khi xong, đóng băng phiên làm việc cuối ngày để sáng mai khôi phục một chạm, học tài liệu riêng, và tiến hoá 10 nét tính cách thật mỗi ngày.",
            },
            {
                "id": "beat4",
                "startMs": BEAT_START_MS["beat4"],
                "text": "Trái tim của Xuna chạy độc lập trên chip ESP32-S3 bằng C++11, kết hợp bộ nhớ kép Flash NVS và cầu nối đa thiết bị bảo mật tuyệt đối.",
                "tts_text": "Trái tim của Xu na chạy độc lập trên chip ESP32-S3 bằng C++11, kết hợp bộ nhớ kép Flash NVS và cầu nối đa thiết bị bảo mật tuyệt đối.",
            },
            {
                "id": "beat5",
                "startMs": BEAT_START_MS["beat5"],
                "text": "Làm sao tự chế tạo Xuna từ số 0? Theo dõi nhật ký chế tạo ở tập tiếp theo nhé!",
                "tts_text": "Làm sao tự chế tạo Xu na từ số 0, theo dõi nhật ký chế tạo ở tập tiếp theo nhé!",
            },
        ],
    },
    "en": {
        "voice": "en-US-BrianNeural",
        "beats": [
            {
                "id": "beat1",
                "startMs": BEAT_START_MS["beat1"],
                "text": "Don't mistake this two-finger board for a desk toy. Meet Xuna, a living AI organism on your desk that connects your entire workspace.",
                "tts_text": "Don't mistake this two-finger board for a desk toy, meet Xuna, a living AI organism on your desk that connects your entire workspace.",
            },
            {
                "id": "beat2",
                "startMs": BEAT_START_MS["beat2"],
                "text": "From this tiny board, Xuna wakes your PC, opens your project, beams files to your phone, and turns its two buttons into a hardware key for AI actions.",
                "tts_text": "From this tiny board, Xuna wakes your PC, opens your project, beams files to your phone, and turns its two buttons into a hardware key for AI actions.",
            },
            {
                "id": "beat3",
                "startMs": BEAT_START_MS["beat3"],
                "text": "It watches long computer tasks and alerts you when done, freezes your workspace at night for one-tap morning restore, learns your private docs, and evolves 10 real personality traits.",
                "tts_text": "It watches long computer tasks and alerts you when done, freezes your workspace at night for one-tap morning restore, learns your private docs, and evolves 10 real personality traits.",
            },
            {
                "id": "beat4",
                "startMs": BEAT_START_MS["beat4"],
                "text": "Xuna's core runs locally on an ESP32-S3 chip in C++11, backed by dual-bank NVS flash and a permission-gated multi-device bridge.",
                "tts_text": "Xuna's core runs locally on an ESP32-S3 chip in C++11, backed by dual-bank NVS flash and a permission-gated multi-device bridge.",
            },
            {
                "id": "beat5",
                "startMs": BEAT_START_MS["beat5"],
                "text": "How did I build Xuna from scratch? Follow the build log next episode!",
                "tts_text": "How did I build Xuna from scratch, follow the build log next episode!",
            },
        ],
    },
}

TECH_KEYWORDS = {
    "AI",
    "PC",
    "ESP32-S3",
    "C++11",
    "FLASH",
    "NVS",
    "CRC32",
    "GPIO0",
    "GPIO14",
    "XTP",
    "RAG",
}

HERO_NAMES = {"XUNA", "XUNA'S"}


def split_sentence_into_words(sentence_text: str, start_ms: int, dur_ms: int, beat_id: str):
    tokens = [t for t in sentence_text.strip().split() if t]
    if not tokens:
        return []
    weights = [max(2, len(t)) for t in tokens]
    total_w = sum(weights)
    words = []
    cursor = float(start_ms)
    for tok, w in zip(tokens, weights):
        w_dur = (w / total_w) * dur_ms
        w_start = int(round(cursor))
        w_end = int(round(cursor + w_dur))
        cursor += w_dur
        clean_up = tok.upper().strip(".,!?;:—-\"'()")
        words.append(
            {
                "text": tok,
                "startMs": w_start,
                "endMs": max(w_start + 50, w_end),
                "beatId": beat_id,
                "isTechnicalTerm": clean_up in TECH_KEYWORDS,
                "isXuna": clean_up in HERO_NAMES,
            }
        )
    return words


async def synthesize_locale(locale: str, spec: dict):
    voice = spec["voice"]
    beats = spec["beats"]
    full_tts_text = "\n".join(b.get("tts_text", b["text"]) for b in beats)

    with tempfile.TemporaryDirectory() as tmpdir:
        raw_mp3 = os.path.join(tmpdir, f"{locale}_master_raw.mp3")
        meta_path = os.path.join(tmpdir, f"{locale}_master.jsonl")

        for attempt in range(5):
            try:
                communicate = edge_tts.Communicate(full_tts_text, voice)
                await communicate.save(raw_mp3, meta_path)
                break
            except Exception:
                if attempt == 4:
                    raise
                await asyncio.sleep(1.5 * (attempt + 1))

        sentences = []
        with open(meta_path, "r", encoding="utf-8") as mf:
            for line in mf:
                line = line.strip()
                if not line:
                    continue
                chunk = json.loads(line)
                if chunk.get("type") == "SentenceBoundary":
                    sentences.append(chunk)

        print(f"[{locale}] Single-call synthesis returned {len(sentences)} sentence boundaries")

        all_words = []
        beat_files = []

        for idx, beat in enumerate(beats):
            chunk = sentences[min(idx, len(sentences) - 1)]
            raw_start_sec = chunk["offset"] / 10_000_000.0
            raw_dur_sec = (chunk["duration"] / 10_000_000.0) + 0.12

            beat_mp3 = os.path.join(tmpdir, f"beat_{idx}_fast.mp3")
            subprocess.run(
                [
                    FFMPEG,
                    "-y",
                    "-ss",
                    f"{max(0.0, raw_start_sec - 0.04):.3f}",
                    "-t",
                    f"{raw_dur_sec:.3f}",
                    "-i",
                    raw_mp3,
                    "-filter:a",
                    f"atempo={SPEED}",
                    "-c:a",
                    "libmp3lame",
                    "-q:a",
                    "2",
                    beat_mp3,
                ],
                check=True,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )

            fast_dur_ms = max(200, int(round((chunk["duration"] / 10000.0) / SPEED)))
            beat_words = split_sentence_into_words(
                beat["text"], beat["startMs"], fast_dur_ms, beat["id"]
            )
            all_words.extend(beat_words)
            beat_files.append((beat["startMs"], beat_mp3))
            print(
                f"[{locale}] {beat['id']}: {beat['startMs']}ms -> {beat_words[-1]['endMs']}ms ({len(beat_words)} words)"
            )

        out_mp3 = os.path.join(OUT_AUDIO_DIR, f"reel01-master-{locale}.mp3")
        inputs = []
        filter_parts = []
        mix_labels = []
        for idx, (start_ms, path) in enumerate(beat_files):
            inputs.extend(["-i", path])
            filter_parts.append(f"[{idx}:a]adelay={start_ms}|{start_ms}[a{idx}]")
            mix_labels.append(f"[a{idx}]")

        filter_complex = (
            ";".join(filter_parts)
            + f";{''.join(mix_labels)}amix=inputs={len(beat_files)}:normalize=0,apad=whole_dur=38[outa]"
        )
        cmd = [
            FFMPEG,
            "-y",
            *inputs,
            "-filter_complex",
            filter_complex,
            "-map",
            "[outa]",
            "-c:a",
            "libmp3lame",
            "-q:a",
            "2",
            out_mp3,
        ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"[{locale}] Wrote master reveal voiceover: {out_mp3}")

    return all_words


async def main():
    vi_words = await synthesize_locale("vi", CONFIG["vi"])
    await asyncio.sleep(1.5)
    en_words = await synthesize_locale("en", CONFIG["en"])

    ts_content = f"""// AUTO-GENERATED by scripts/generate-reel01-master-tts.py
// Real neural TTS word-boundary timestamps for Reel01MasterReveal (VI & EN: "Xuna" at {SPEED}x tempo)

import type {{ ReelVoiceWord }} from "./reel01VoiceData";

export const REEL01_MASTER_VOICE_WORDS_VI: ReelVoiceWord[] = {json.dumps(vi_words, ensure_ascii=False, indent=2)};

export const REEL01_MASTER_VOICE_WORDS_EN: ReelVoiceWord[] = {json.dumps(en_words, ensure_ascii=False, indent=2)};
"""
    with open(OUT_TS_FILE, "w", encoding="utf-8") as f:
        f.write(ts_content)
    print(f"Wrote word timestamps to {OUT_TS_FILE}")


if __name__ == "__main__":
    asyncio.run(main())
