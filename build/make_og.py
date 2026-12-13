# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 15 · 카메라 앵글 편 — 공유 미리보기(og) 그림을 만든다. 표지 그림(assets/img/cover_*.webp)이 들어오면 그것을 잘라 쓰고, 없으면 글자+캐릭터로 만든다."""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
ITEMS = [("og_index", "cover_index", "구조 먼저 그리기 연구실 15 · 카메라 앵글 편", "캐릭터는 그대로, 카메라만 옮긴다", ["fruitfly", "haru", "sia", "moa", "doctor"]),
 ("og_01", "cover_01", "1부 프롬프트 여섯 조각", "여섯 요소·한 조각·멀티모달·정규화", ["haru", "fruitfly", "jupanbot"]),
 ("og_02", "cover_02", "2부 옆으로 돌기", "정면·3/4·옆·cos", ["sia", "doctor", "fruitfly"]),
 ("og_03", "cover_03", "3부 위아래로", "눈높이·로우·하이·웜즈아이", ["moa", "doctor", "jupanbot"]),
 ("og_04", "cover_04", "4부 거리: 9가지 샷", "담기는 높이·미디엄·풀·롱", ["haru", "doctor", "fruitfly"]),
 ("og_05", "cover_05", "5부 시선과 빛", "나를 보는 눈·비켜 보기·색온도·조명비", ["sia", "fruitfly", "doctor"]),
 ("og_06", "cover_06", "6부 표정 세기 × 앵글", "감정 시트·세기 %·조합", ["haru", "sia", "moa"]),
 ("og_07", "cover_07", "7부 마스코트와 움직임", "R-T-S-C·3포즈·스틱맨", ["fruitfly", "haru", "moa"]),
 ("og_08", "cover_08", "8부 샷 시트와 사양서", "JSON·샷 시트·파일 이름·일관성", ["haru", "sia", "doctor"]),
 ("og_09", "cover_09", "9부 실패 사례 실험실", "진단 다섯 줄·실패 8종", ["jupanbot", "fruitfly", "doctor"]),
 ("og_10", "cover_10", "10부 실전 연습장", "촬영 세트장·샷 감별대·공방·진단", ["moa", "doctor", "fruitfly"])]
os.makedirs(os.path.join(ROOT, "assets", "og"), exist_ok=True)
for key, cover, t1, t2, cast in ITEMS:
    cp = os.path.join(ROOT, "assets", "img", cover + ".webp")
    if os.path.exists(cp):
        im = Image.open(cp).convert("RGB"); w, h = im.size; nh = int(w * 630 / 1200)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh)).resize((1200, 630))
    else:
        im = Image.new("RGB", (1200, 630), "#ffffff"); d = ImageDraw.Draw(im)
        for x in range(0, 1200, 40):
            for y in range(0, 630, 40):
                if (x // 40 + y // 40) % 2 == 0: d.rectangle([x, y, x + 39, y + 39], fill="#f3f6fa")
        d.rectangle([0, 0, 1200, 8], fill="#0f8f84")
        d.text((60, 70), t1, font=ImageFont.truetype(F, 58), fill="#16212b")
        d.text((60, 160), t2, font=ImageFont.truetype(F, 36), fill="#0f8f84")
        d.text((60, 560), "안상선 · ahnboat lab", font=ImageFont.truetype(F, 24), fill="#5b6874")
        for i, c in enumerate(cast):
            f = Image.open(os.path.join(ROOT, "assets", "chars", f"{c}_e01.webp")).convert("RGBA").resize((220, 220), Image.NEAREST)
            im.paste(f, (1200 - 60 - 230 * (len(cast) - i), 330), f)
    im.save(os.path.join(ROOT, "assets", "og", key + ".jpg"), quality=82)
print("og done")
