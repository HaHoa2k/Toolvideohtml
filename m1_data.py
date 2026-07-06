"""Module 1: Data Preparation.

Provides the script data consumed by the rest of the pipeline. Each slide is
a dict with:
    id:         unique identifier (e.g. "slide_1")
    chinese:    main keyword (target language)
    pinyin:     pronunciation guide
    meaning:    translation in the native language
    voice_text: exact sentence the AI voice will speak
"""

SLIDES = [
    {
        "id": "slide_1",
        "chinese": "你好",
        "pinyin": "nǐ hǎo",
        "meaning": "Xin chào",
        "voice_text": "Nǐ hǎo. Nghĩa là xin chào.",
    },
    {
        "id": "slide_2",
        "chinese": "谢谢",
        "pinyin": "xiè xiè",
        "meaning": "Cảm ơn",
        "voice_text": "Xiè xiè. Nghĩa là cảm ơn.",
    },
    {
        "id": "slide_3",
        "chinese": "对不起",
        "pinyin": "duì bù qǐ",
        "meaning": "Xin lỗi",
        "voice_text": "Duì bù qǐ. Nghĩa là xin lỗi.",
    },
    {
        "id": "slide_4",
        "chinese": "再见",
        "pinyin": "zài jiàn",
        "meaning": "Tạm biệt",
        "voice_text": "Zài jiàn. Nghĩa là tạm biệt.",
    },
    {
        "id": "slide_5",
        "chinese": "我爱你",
        "pinyin": "wǒ ài nǐ",
        "meaning": "Anh yêu em",
        "voice_text": "Wǒ ài nǐ. Nghĩa là anh yêu em.",
    },
]
