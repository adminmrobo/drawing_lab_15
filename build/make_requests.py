# -*- coding: utf-8 -*-
"""Genspark 그림 요청 꾸러미 생성 — 15 카메라 앵글 편. python3 build/make_requests.py [참고그림폴더]
페이지의 A 프롬프트·B 문장·갤러리 프롬프트도 여기서 가져간다(이 파일이 원본).
그림 하나 = PROMPTS[키] = (파일 이름, 페이지, 쓰는 곳, 그림 설명, 프롬프트, 화풍)
참고 그림(draw_13.zip)은 저장소에 넣지 않는다. 참고그림폴더를 주면 컨버팅 요청 꾸러미에만 함께 담는다."""
import os, csv, sys, zipfile, shutil
sys.path.insert(0, os.path.dirname(__file__))
from fitting_en import EN, EXTRA
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, "docs", "image_requests")

PIX = "Art style (required, always): 16-bit RPG style pixel art with clearly visible square pixels, limited palette, bold dark outline, 2-3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.\nMatch the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style.\nBright daytime photo studio inside the laboratory, white walls, softboxes and reflectors, light lavender, mint and pink accents."
ANI = "Art style: high-quality anime illustration, clean confident lineart, two-tone cel shading, natural adult proportions (about 7 heads tall).\nMatch the attached character reference images exactly (face, hair, colors, fixed accessories). Everyone is an adult."
END = ("Content rating: below adult content; no nudity, no sexual content, no lingerie, no see-through clothing, no camera angle looking up a skirt; modest fitting-model photo. "
       "Adult proportions, not childlike; preppy outfits are worn as adult fashion (no school setting, no school name, no school bag logo). "
       "No text, no letters, no numbers, no logos, no watermark. Correct hands with five fingers. Not resembling any real person or any existing anime/game character.")
ENDC = "No text, no letters, no numbers, no logos, no weapons, no blood, no real brands, everyone an adult, modest outfits."
SAFE = "Composition: every face and hand inside the central safe area (12% margin left and right, 10% top, 18% bottom); bottom-left corner plain and bright."
CH = {
 "haru": "Haru (adult lab assistant in her twenties, long straight pink hair with navy streaks and EXACTLY ONE thick navy streak down the CENTER of the bangs, EXACTLY TWO round hair buns on top, small ahoge, big blue eyes)",
 "sia": "Sia (adult intern in her twenties, long straight jet-black hair, NO hair accessories at all, gray eyes, small silver earrings)",
 "moa": "Moa (adult intern in her twenties, long ash-beige wavy hair, EXACTLY ONE white frilled headband and ONE white ribbon over her LEFT ear (viewer's right side), amber eyes)",
 "teacher": "the Drawing Teacher (woman in her late thirties, dark navy straight bob, a yellow pencil tucked behind her RIGHT ear (viewer's left side), no glasses, calm confident face)",
 "doctor": "the Professor (adult male scientist in his thirties, dark charcoal spiky hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses)",
 "fly": "the Fruit Fly director (tiny cartoon fruit fly, large red compound eyes, retro dark blue helmet with a yellow-white stripe, tiny white lab coat, translucent wings, sitting in a small director's chair)",
 "bot": "AbaBot camera operator (boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes, short antenna topped with a red-brown abacus bead, gray segmented arms, small tank treads, holding a camera)",
 "staff": "three small cute dark navy silhouette staff members with white dot eyes (X1 holding a light stand, X2 holding a clapperboard slate, X3 holding a small monitor)",
}
OUT = {"haru": "lavender hoodie with white drawstrings under an open white lab coat, dark straight trousers",
       "sia": "charcoal long-sleeved knee-length dress with a gray bow at the collar",
       "moa": "camel knit cardigan over a white blouse, brown below-the-knee skirt",
       "teacher": "gray work shirt with rolled-up sleeves and dark slim trousers",
       "doctor": "white lab coat over a black vest, white shirt and black tie"}
REFS = {"haru": ["haru_anime_base.png", "haru_sheet.png"], "sia": ["sia_anime_base.png", "sia_sheet.png"], "moa": ["moa_anime_base.png", "moa_sheet.png"],
        "teacher": ["ref_teacher_sheet.png"], "doctor": ["doctor_sheet.png"], "fly": ["fruitfly_sprites_6.png"], "bot": ["jupanbot_ref_genspark_v0.png"], "staff": []}
PAGE = {0: "index.html", 1: "01_six_parts.html", 2: "02_yaw.html", 3: "03_pitch.html", 4: "04_shot.html", 5: "05_gaze_light.html", 6: "06_expression.html", 7: "07_mascot_motion.html", 8: "08_shot_sheet.html", 9: "09_failure_lab.html", 10: "practice/index.html"}
KO = {"하루": "haru", "시아": "sia", "모아": "moa", "작화선생": "teacher"}
NAME_EN = {"haru": "Haru", "sia": "Sia", "moa": "Moa", "teacher": "the Drawing Teacher"}

PROMPTS, CONV_OF, WHO_OF, CONVS, GS_FULL = {}, {}, {}, {}, {}
def add(key, no, part, alt, prompt, style, chars, conv, attach_extra=None):
    PROMPTS[key] = (key + ".webp", PAGE[no], part, alt, prompt, style)
    WHO_OF[key] = chars
    CONV_OF[key] = conv
    c = CONVS.setdefault(conv, dict(keys=[], refs=[], extra=[]))
    c["keys"].append(key)
    for ch in chars:
        for r in REFS.get(ch, []):
            if r not in c["refs"]:
                c["refs"].append(r)
    for e in (attach_extra or []):
        if e not in c["extra"]:
            c["extra"].append(e)
def attach_of(key):
    c = CONVS[CONV_OF[key]]
    return ", ".join(c["refs"] + c["extra"]) or "(없음)"

def cam_en(yaw, pitch, shot):
    a = abs(float(yaw))
    side = "her left" if float(yaw) >= 0 else "her right"
    if a < 8: y = "front view (yaw 0°)"
    elif a < 70: y = f"three-quarter view from {side} side (yaw about {int(a)}°)"
    elif a < 115: y = f"side profile from {side} side (yaw about {int(a)}°)"
    elif a < 170: y = f"from behind over {side} shoulder (yaw about {int(a)}°)"
    else: y = "from behind (yaw 180°)"
    p = float(pitch)
    if abs(p) < 4: pt = "camera at eye level (pitch 0°)"
    elif p >= 75: pt = f"top-down view from directly above (pitch about +{int(p)}°)"
    elif p > 0: pt = f"high angle looking down about {int(p)}°"
    elif p <= -50: pt = f"worm's-eye view from near the ground, about {int(-p)}° below eye level, her face and eyes still clearly visible"
    else: pt = f"low angle about {int(-p)}° below eye level"
    sh = {"풀샷": "full shot, head to toe fully inside the frame", "롱샷": "long shot, she fills about a third of the frame height", "니샷": "knee shot (head to just below the knees)",
          "미디엄 샷": "medium shot (head to waist)", "클로즈업": "close-up (head and shoulders)", "감정 시트": "expression sheet layout"}.get(shot.split("(")[0].strip(), shot)
    return f"{y}, {pt}, {sh}"

def who_line(chars, outfit):
    return "; ".join(CH[c] for c in chars) + f". Outfit: {outfit}."

# ---------------------------------------------------------------- 피팅 촬영 컨버팅
ROWS = [r for r in csv.DictReader(open(os.path.join(os.path.dirname(__file__), "fitting.csv"), encoding="utf-8")) if r["세트"] != "중복"]
FIT = []   # (no, row dict, chars, en)
def part_of(s):
    for ch in s:
        if ch.isdigit():
            return int(ch)
    return 0
for r in ROWS:
    no = r["no"]; en = EN[no]
    chars = [KO[x.strip()] for x in r["모델"].split("+")]
    FIT.append(dict(no=no, row=r, chars=chars, en=en, part=part_of(r["쓰는 부"]) or 1, extra=False))
for (no, model, line, yaw, pitch, shot, p1, e1, p2, e2, part, en) in EXTRA:
    r = {"no": no, "세트": "B", "모델": model, "의상 라인(타깃 연령)": line, "옆 회전(요)": str(yaw), "위아래(피치)": str(pitch), "샷": shot, "포즈": p1, "컷1 표정": e1, "컷2 포즈(변주)": p2, "컷2 표정": e2, "수위·체형 조치": "없음", "쓰는 부": part}
    FIT.append(dict(no=no, row=r, chars=["teacher"], en=en, part=int(part), extra=True))

for f in FIT:
    r, en, chars, no = f["row"], f["en"], f["chars"], f["no"]
    outfit = en["outfit"]
    if outfit.startswith("her usual outfit"):
        outfit = OUT[chars[0]] + outfit[len("her usual outfit"):]
    yaw, pitch = r["옆 회전(요)"], r["위아래(피치)"]
    cam = cam_en(yaw if yaw not in ("—", "") else 0, pitch if pitch not in ("—", "") else 0, r["샷"])
    ratio = "16:9" if len(chars) > 1 or r["샷"] in ("감정 시트",) or no == "59" else "2:3"
    head = "Illustration, wide 16:9." if ratio == "16:9" else "Illustration, vertical 2:3."
    refline = "" if f["extra"] else f"Composition reference: the attached image ref_{no}.jpg. Copy ONLY its camera angle, framing, pose and lighting mood. Do NOT copy its character's face, hair, outfit design, any text, names, halos or logos.\n"
    p1 = (f"{head}\n{ANI}\n{refline}Fitting-model photo shoot (anime style) for an online fashion store.\n"
          f"Character(s): {who_line(chars, outfit)}\nCamera: {cam}.\nPose: {en['p1']}.\nExpression: {en['e1']}.\nScene: {en['scene']}. Light: 5500K neutral daylight, key-to-fill ratio 1:1.5 unless the scene says otherwise.\n{END}")
    p2a = f"Same characters, same outfit, same camera angle and framing as the previous image (keep the same framing). Change only: pose — {en['p2']}. Keep the expression."
    p2 = f"Same image. Change only: expression — {en['e2']}. Keep everything else."
    base_ = ("Base image: the previous image in this conversation. Keep the same character(s), outfit, camera angle, framing, scene and light; change only what is listed under 'Change'.\n")
    def _full(pose, expr, change):
        return (f"{head}\n{ANI}\n{base_}Change: {change}.\nFitting-model photo shoot (anime style) for an online fashion store.\n"
                f"Character(s): {who_line(chars, outfit)}\nCamera: {cam}.\nPose: {pose}.\nExpression: {expr}.\nScene: {en['scene']}. Light: 5500K neutral daylight, key-to-fill ratio 1:1.5 unless the scene says otherwise.\n{END}")
    GS_FULL[f"f{no}_2a"] = _full(en['p2'], en['e1'], "pose only")
    GS_FULL[f"f{no}_2"] = _full(en['p2'], en['e2'], "expression only")
    conv = f"fit_{no}"
    extra = [] if f["extra"] else [f"ref_{no}.jpg"]
    nm = " + ".join(r["모델"].split("+")).replace("  ", " ")
    add(f"f{no}_1", f["part"], f"{f['part']}부 피팅 갤러리", f"{nm} 피팅 컷1 — {r['의상 라인(타깃 연령)']}, {r['포즈']}(표정 {r['컷1 표정']})", p1, "anime", chars, conv, extra)
    add(f"f{no}_2a", f["part"], f"{f['part']}부 피팅 갤러리", f"{nm} 피팅 컷2(포즈만) — 같은 옷·같은 카메라, {r['컷2 포즈(변주)']}", p2a, "anime", chars, conv)
    add(f"f{no}_2", f["part"], f"{f['part']}부 피팅 갤러리", f"{nm} 피팅 컷2 — 같은 옷·같은 카메라, {r['컷2 포즈(변주)']}(표정 {r['컷2 표정']})", p2, "anime", chars, conv)

# ---------------------------------------------------------------- 비교 세트·원고 예제 연구실 버전
def body(chars, outfit, cam, pose, expr, scene, light="5500K neutral daylight, key-to-fill ratio 1:1.5"):
    return f"Character(s): {who_line(chars, outfit)}\nCamera: {cam}.\nPose: {pose}.\nExpression: {expr}.\nScene: {scene}. Light: {light}.\n{END}"
def full(head, chars, outfit, cam, pose, expr, scene, light="5500K neutral daylight, key-to-fill ratio 1:1.5"):
    return f"{head}\n{ANI}\n" + body(chars, outfit, cam, pose, expr, scene, light)
V23, W169 = "Illustration, vertical 2:3.", "Illustration, wide 16:9."
add("book_701", 1, "1부 1단계", "하루 기준 컷 — 원고 예제 7-01 연구실 버전, 정면 전신(흰 배경)",
    full(V23, ["haru"], OUT["haru"], "front view (yaw 0°), camera at eye level, full shot head to toe, about 3.5 m", "standing straight, arms relaxed", "gentle smile 10%", "clean seamless white #FFFFFF background, character reference sheet look"), "anime", ["haru"], "book_haru")
add("book_702", 1, "1부 3단계", "하루 3/4 컷 — 원고 예제 7-02 연구실 버전(멀티모달)",
    "Same character as the attached reference (the previous image). Change only: camera — three-quarter view (yaw 45°), eye level, medium shot (head to waist). Expression: neutral with smile 8%, eyelids relaxed 5%. Keep the face, hair buns, navy streak, outfit, colors and the white background exactly.", "anime", ["haru"], "book_haru")
add("book_703", 1, "1부 4단계", "하루 로우 앵글 미디엄 샷 — 원고 예제 7-03 연구실 버전(정규화)",
    "Same character as the attached reference. Haru, adult in her twenties. Camera: medium shot, three-quarter view (yaw 30°), low angle from 15° below eye level, 2 m. Expression: subtle smile 10%. Light: soft two-point, 5500K, ratio 1:1.5. Background: seamless white #FFFFFF. Keep her fixed look exactly. " + END, "anime", ["haru"], "book_haru")
SIA_OUT = "a preppy look: navy blazer, white shirt with a red ribbon tie, gray plaid pleated skirt to the knee, dark tights and loafers"
for k, (yaw, nm) in {"cmp_sia_yaw0": (0, "정면"), "cmp_sia_yaw45": (45, "3/4"), "cmp_sia_yaw90": (90, "옆")}.items():
    pr = full(V23, ["sia"], SIA_OUT, cam_en(yaw, 0, "풀샷") + ", 3.4 m", "standing naturally, her whole body facing forward, arms relaxed", "calm smile 10%", "plain light-gray studio") if yaw == 0 else \
        f"Same character, same outfit, same pose, same light and the same studio as the previous image. Change only: camera — {cam_en(yaw, 0, '풀샷')}. Her body stays facing the same direction; only the camera moves around her."
    add(k, 2, "2부 비교 세트", f"시아 옆 회전 {yaw}° — 같은 자리, 같은 옷, 카메라만 {nm}", pr, "anime", ["sia"], "cmp_sia")
add("book_707", 5, "5부 2단계", "시아 미디엄 3/4 컷 — 오른쪽을 바라보는 시선(원고 예제 7-07 연구실 버전)",
    full(V23, ["sia"], "a cream knit sweater and a plaid long skirt", "medium shot, three-quarter view from her left side (yaw 45°), eye level, 2 m; she is placed on the left third of the frame", "looking toward the right edge of the frame (open space on the right)", "gentle smile 10%", "simple soft pastel background", "indoor conversation lighting, 4500K, ratio 1:2"), "anime", ["sia"], "cmp_sia")
MOA_OUT = "a camel trench coat over a white knit, wide beige trousers and brown loafers"
for k, (p, nm) in {"cmp_moa_p0": (0, "눈높이"), "cmp_moa_m30": (-30, "로우 앵글 −30°"), "cmp_moa_p30": (30, "하이 앵글 +30°")}.items():
    pr = full(V23, ["moa"], MOA_OUT, cam_en(20, 0, "풀샷") + ", 3.5 m; the horizon line passes through her eyes", "standing straight, hands relaxed", "gentle smile 10%", "an open plaza with a low horizon") if p == 0 else \
        f"Same character, same outfit, same pose, same light and the same plaza as the previous image. Change only: camera — {cam_en(20, p, '풀샷')}. She keeps standing straight; only the camera height changes. Adult proportions."
    add(k, 3, "3부 비교 세트", f"모아 위아래 {nm} — 같은 자리, 같은 옷, 카메라 높이만", pr, "anime", ["moa"], "cmp_moa")
T_OUT = "an evening blouse buttoned to the collarbone and a black knee-length pencil skirt"
add("cmp_t_warm", 5, "5부 3단계", "작화선생 저녁 컷 — 색온도만 3200K",
    full(V23, ["teacher"], T_OUT, "medium shot, yaw 20°, eye level, 1.5 m", "standing by a window, one hand on the sill", "calm smile 10%", "a quiet studio by a window", "3200K warm tungsten evening light, key-to-fill 1:1.5"), "anime", ["teacher"], "cmp_teacher")
add("cmp_t_hard", 5, "5부 4단계", "작화선생 강한 명암 컷 — 조명비만 1:4",
    "Same character, same outfit, same pose as the previous image. Change only: camera — close-up (head and shoulders), and light — 5500K, key light from 60° on her right, key-to-fill ratio 1:4 (the shadow side darker but still showing detail).", "anime", ["teacher"], "cmp_teacher")
add("cmp_haru9", 4, "4부 1단계", "하루 9샷 시트 — 카메라 거리와 각도만 바꾼 아홉 컷",
    f"{W169}\n{ANI}\nA 3×3 reference sheet of the same character in the same outfit and the same light (5500K, 1:1.5), each frame a different camera setup: (1) selfie from 0.5 m and 15° above, (2) extreme close-up of the eyes, (3) close-up 0.8 m, (4) medium shot 1.5 m head to waist, (5) full shot 3 m head to toe, (6) long shot 8 m on a quiet street, (7) over-the-shoulder from behind a man's shoulder (the Professor seen from behind, his shoulder fills the left quarter), (8) Dutch angle tilted 20°, (9) looking away toward the open side. Thin white gutters between frames, no labels.\nCharacter: {who_line(['haru'], OUT['haru'])}\n{END}", "anime", ["haru", "doctor"], "cmp_haru")
add("cmp_haru_smile", 6, "6부 4단계", "하루 미소 10% — 하이 +30°와 로우 −30° 비교",
    f"{W169}\n{ANI}\nTwo frames side by side of the same character with the same expression (gentle smile 10%), same outfit and light: left frame high angle 30° looking down, right frame low angle 30° looking up, both medium shots. Show how the same smile reads differently from above and from below. No labels.\nCharacter: {who_line(['haru'], OUT['haru'])}\n{END}", "anime", ["haru"], "cmp_haru")
add("mascot_3pose", 7, "7부 1단계", "연구실 마스코트 시안 — 초파리 2D 벡터 정면·측면·액션 3포즈",
    "Illustration, wide 16:9.\n[Role] Act as a 15-year experienced character designer specializing in simple 2D vector mascots.\n[R] Lab mascot of the Fruit Fly director: a friendly guide who explains experiments.\n[T] Readers who are new to drawing and AI.\n[S] Clean 2D vector, uniform 3px dark navy lines, flat colors (red compound eyes, dark blue helmet with a yellow-white stripe, white lab coat, translucent wings), no gradients.\n[C] Recognizable at 64 px and in black and white; no text; not resembling any existing mascot.\n[Poses] Front (yaw 0°): holding a clipboard, eye smile 30%. Side (yaw 90°): flying forward, soft smile 10%, gaze 15° down. Action (yaw 30°, low angle 10°): pointing up with surprise 10%.\nThree poses side by side on a plain white background. " + ENDC, "vector", ["fly"], "mascot")


# ---------------------------------------------------------------- 선 넘었다 장면
CROSS = {1: ("haru", "bot", "AbaBot raising a giant list of five ticked poses and a sixth crazy one (jump + spin + handstand at once); Haru with arms crossed, saying no with a firm smile"),
         2: ("sia", "fly", "the Fruit Fly director gesturing 'turn your head all the way back'; Sia calmly holding up three fingers, refusing"),
         3: ("moa", "fly", "the Fruit Fly director pointing at the camera on the floor; Moa standing straight with hands on hips, refusing to kick her leg over the camera"),
         4: ("haru", "bot", "AbaBot asking Haru to freeze in mid-air; Haru standing on the floor laughing and shaking her head, five tally marks on the slate"),
         5: ("teacher", "fly", "the Fruit Fly director asking to look at the camera and out the window at once; the Drawing Teacher tapping her sketchbook, explaining patiently"),
         6: ("sia", "bot", "AbaBot holding two signs (smile 100% and surprise 100%); Sia with a deadpan face crossing her arms"),
         7: ("teacher", "fly", "the Fruit Fly director spinning in the air demanding ten spins; the Drawing Teacher stopping him with a raised palm, holding stick-figure sketches"),
         8: ("moa", "bot", "AbaBot asking for the same pose twenty more times; Moa pointing at a shot sheet clipboard held by X2"),
         9: ("sia", "fly", "the Fruit Fly director and AbaBot wanting to shoot eight failure shots in one frame; Haru, Sia, Moa and the Drawing Teacher all crossing their arms together")}
for no, (model, req, scene) in CROSS.items():
    chars = [model, req, "staff"] if no != 9 else ["haru", "sia", "moa", "teacher", "fly", "bot", "staff"]
    pr = (f"Illustration, wide 16:9.\n{ANI}\nComic reaction shot on the fitting-shoot set (bright studio, softboxes, a camera on a tripod). {scene}. X2 holds a clapperboard slate with tally marks only (no readable text). "
          f"The over-the-line pose itself is NOT drawn; show only the moment of stopping it, everyone safe and cheerful.\nCharacters: " + "; ".join(CH[c] + (", wearing " + OUT[c] if c in OUT else "") for c in chars) + f".\n{END}")
    add(f"x_cross_{no:02d}", no, f"{no}부 선 넘었다", f"{no}부 선 넘었다 장면 — 요청 횟수를 넘긴 순간을 모델이 말리는 코믹 컷", pr, "anime", chars, f"cross_{(no - 1) // 5 + 1}")

# ---------------------------------------------------------------- 실패와 고친 그림
from content_c import FAILS
FAILP = {
 "fail1_gaze": ("haru", "medium shot, three-quarter view (yaw 30°), eye level, 1.6 m", "standing, hands relaxed", "smile 15%, eyes looking vaguely up and away at nothing (gaze not specified)", "plain white studio"),
 "fail2_leg": ("sia", "full shot from below with no angle given (very low, about 40° below eye level, close 1.6 m), legs strongly elongated", "standing", "calm", "plain gray studio"),
 "fail3_worm": ("moa", "extreme worm's-eye view from the floor, 75° below, so close that her shoes are huge and only the underside of her chin shows", "walking toward the camera", "neutral", "a park path"),
 "fail4_young": ("haru", "high angle 55° looking down, full shot", "standing with hands together", "cute smile", "a plain studio (the outfit described only as 'school uniform')"),
 "fail5_dutch": ("haru", "over-the-shoulder from behind the Professor, camera tilted about 42° so the floor slopes steeply", "talking to the Professor", "tense 20%", "a lab corridor"),
 "fail6_light": ("teacher", "close-up, yaw 20°, eye level, 0.9 m", "looking at the camera", "calm", "dark background", ),
 "fail7_ribbon": ("moa", "three-quarter view from her right side (yaw −40°), medium shot", "standing", "smile 15%", "plain studio"),
 "fail8_pose": ("sia", "front view, full shot, 3 m", "her body facing the camera while her head is turned about 180° backward (an unnatural twisted neck, shown as a failure example, no gore)", "neutral", "plain studio"),
}
FIXP = {
 "fix1_gaze": "Same image. Change only: gaze — looking straight into the camera.",
 "fix2_leg": "Same character and outfit. Change only: camera — low angle about 15° below her eye level, 4 m away, adult proportions (normal leg length).",
 "fix3_worm": "Same character and outfit. Change only: camera — low angle about 45° from near the ground, 4 m away; her face and eyes clearly visible.",
 "fix4_young": "Same character. Change only: outfit described as a preppy look (navy blazer, knit vest, pleated skirt) worn as adult fashion; body — adult woman in her twenties with adult proportions; camera — high angle about 25°.",
 "fix5_dutch": "Same image. Change only: camera tilt — about 15° (still over-the-shoulder).",
 "fix6_light": "Same image. Change only: light — key-to-fill ratio about 1:2 with a soft reflector fill, 5500K.",
 "fix7_ribbon": "Same image. Change only: move the white ribbon to her LEFT ear. The camera is on her right side, so the ribbon sits on the far side of her head and shows only partly behind her hair.",
 "fix8_pose": "Same character and outfit. Change only: camera — yaw 150° (behind her left shoulder); pose — she looks back over her shoulder naturally.",
}
for i, f in enumerate(FAILS):
    k, fk = f["key"], f["fix_key"]
    model, cam, pose, expr, scene = FAILP[k]
    out = SIA_OUT if model == "sia" else OUT[model]
    light = "5500K, key-to-fill ratio 1:5 from the side so half the face is pitch black with blotchy shadows" if k == "fail6_light" else "5500K, ratio 1:1.5"
    if k == "fail4_young":
        out = "school uniform"
    if k == "fail7_ribbon":
        who7 = CH["moa"].replace("ONE white ribbon over her LEFT ear (viewer's right side)", "ONE white ribbon")
        pr = f"{V23}\n{ANI}\nIntentional failure example for a lesson.\nCharacter: {who7}. Outfit: {OUT['moa']}. The ribbon is wrongly placed on her RIGHT ear.\nCamera: {cam}.\nPose: {pose}.\nExpression: {expr}.\nScene: {scene}. Light: {light}.\n{END}"
    else:
        pr = f"{V23}\n{ANI}\nIntentional failure example for a lesson.\n" + body([model], out, cam, pose, expr, scene, light)
    conv = f"fail_{i // 2 + 1}"
    chars = [model] + (["doctor"] if k == "fail5_dutch" else [])
    add(k, 9, "9부 실패 그림", f["alt"], pr, "anime", chars, conv)
    add(fk, 9, "9부 고친 그림", f["fix_alt"], FIXP[fk], "anime", chars, conv)

# ---------------------------------------------------------------- 직접 만들어 보기 B
from content_make import MAKE_B
for (key, no, alt, prompt, base) in MAKE_B:
    add(key, no, f"{no}부 직접 만들기 B", alt, prompt, "anime", WHO_OF[base], f"make_{no}", [base + ".webp"])

# ---------------------------------------------------------------- 표지
def cover(key, no, alt, scene, chars, meta, conv):
    p = f"Website top cover illustration, wide 16:9.\n{PIX}\nScene: {scene}\nCharacters:\n  " + ";\n  ".join(CH[c] + (", wearing " + OUT[c] if c in OUT else "") for c in chars) + f".\nVisual metaphor: {meta}\n{SAFE}\n{ENDC}"
    add(key, no, f"{no}부 표지" if no else "목차 표지", alt, p, "pixel", chars, conv)
COV = [
 ("cover_index", 0, "피팅몰 촬영 스튜디오 · 감독 의자의 초파리, 카메라 뒤 박사와 주판봇, 조명·슬레이트·모니터를 든 스텝, 옷걸이 앞 모델 넷", "a bright fitting-shoot studio inside the lab: clothing racks with many outfits, softboxes, a camera on a dolly track", ["fly", "doctor", "bot", "staff", "haru", "sia", "moa", "teacher"], "the camera moves on a circular track around the models who stand still"),
 ("cover_01", 1, "피팅몰 촬영 첫날 · 여섯 조각 주문서와 슬레이트, 카메라 앞에 선 하루", "a director's board with six colored cards pinned in a row, Haru standing in front of a white backdrop", ["fly", "doctor", "bot", "haru", "staff"], "six cards = six prompt parts; one card shows a small camera icon"),
 ("cover_02", 2, "카메라가 인물 둘레를 돈다 · 원형 레일 위의 카메라와 시아", "a circular floor track around Sia with the camera at three positions (front, three-quarter, side)", ["doctor", "sia", "fly", "bot"], "angle marks on the floor like a clock face"),
 ("cover_03", 3, "카메라가 바닥에서 천장까지 · 크레인 위 박사와 바닥에 엎드린 주판봇 사이의 모아", "a camera crane lifting the Professor high while AbaBot lies on the floor with another camera, Moa standing straight in between", ["doctor", "bot", "moa", "fly"], "a vertical scale bar from floor to ceiling"),
 ("cover_04", 4, "줄자와 9샷 시트 · 레일 위에서 가까워졌다 멀어지는 카메라 앞의 하루", "a long dolly track with distance markers on the floor, Haru at one end, a 3x3 photo board on the wall", ["doctor", "haru", "fly", "bot"], "nine framed photos of different sizes"),
 ("cover_05", 5, "조명을 맞추는 X1 · 반사판 앞의 작화선생과 창가의 시아", "a studio with a warm lamp on one side and cool window light on the other, the Drawing Teacher looking at the camera and Sia looking out the window", ["teacher", "sia", "fly", "staff"], "warm orange and cool blue light meeting in the middle"),
 ("cover_06", 6, "표정 볼륨 손잡이 · 미소를 맞추는 하루·시아·모아", "three models in front of a mixing desk with big round volume knobs, a monitor showing faces", ["haru", "sia", "moa", "bot"], "a volume knob turning a smile from small to big"),
 ("cover_07", 7, "움직임을 찍는 날 · 점프하는 모아를 정면·옆·바닥 세 카메라가 동시에 찍고, 작화선생과 하루가 모니터로 키 포즈를 고른다", "Moa jumping in the middle of a bright studio while three cameras on tripods film her from the front, the side and low near the floor; the Drawing Teacher and Haru check three small monitors showing crouch, peak and landing", ["teacher", "fly", "haru", "moa"], "three small monitor frames showing the same jump from three camera positions; tape arrows on the floor showing the running direction with empty space ahead"),
 ("cover_08", 8, "슬레이트와 샷 시트 · 컷 번호가 붙은 사진 벽 앞의 X2와 모델들", "a wall of small photos with clipped tags (no readable text), X2 holding a clapperboard, a clipboard with a table", ["staff", "haru", "sia", "teacher"], "photos connected to rows of a sheet with strings"),
 ("cover_09", 9, "실패 컷 여덟 장이 붙은 보드 · 진단 순서표 앞에 모인 촬영 팀", "a board with eight crooked photos, a five-row checklist poster, everyone gathered", ["bot", "fly", "doctor", "sia"], "five colored rows like traffic lights"),
 ("cover_10", 10, "촬영 세트장 · 실전 연습장", "an empty set with tape marks on the floor and a camera waiting, models warming up", ["moa", "doctor", "fly", "bot"], "tape marks shaped like camera positions"),
]
for k, no, alt, scene, chars, meta in COV:
    cover(k, no, alt, scene, chars, meta, f"cover_{['a', 'b', 'c'][min(2, no // 4)]}")

# ---------------------------------------------------------------- 내보내기
def write_all(ref_dir=None):
    if os.path.isdir(D):
        shutil.rmtree(D)
    os.makedirs(D)
    with open(os.path.join(ROOT, "checklist.csv"), "w", newline="", encoding="utf-8") as fp:
        w = csv.writer(fp); w.writerow(["file", "page", "part", "alt", "style", "conversation", "attach"])
        for k, v in PROMPTS.items():
            w.writerow([v[0], v[1], v[2], v[3], v[5], CONV_OF[k], attach_of(k)])
    groups = {"1_표지": [], "2_컨버팅": [], "3_비교와_원고예제": [], "4_직접만들기B": [], "5_선넘었다": [], "6_실패와고친": []}
    def gname(c):
        return "1_표지" if c.startswith("cover") else "2_컨버팅" if c.startswith("fit_") else "4_직접만들기B" if c.startswith("make") else "5_선넘었다" if c.startswith("cross") else "6_실패와고친" if c.startswith("fail") else "3_비교와_원고예제"
    for c, info in CONVS.items():
        groups[gname(c)].append(c)
        L = [f"# 요청문 {c}", "", "Genspark 새 대화 하나에서 아래 순서대로 만듭니다. 같은 대화에서 이어 만들어야 같은 인물·같은 카메라가 유지됩니다.", "",
             f"**첨부할 그림**: {', '.join(info['refs'] + info['extra']) or '(없음)'}", ""]
        for i, k in enumerate(info["keys"], 1):
            v = PROMPTS[k]
            L += [f"## {i}. {v[0]}", "", f"- 쓰는 곳: {v[1]} · {v[2]}", f"- 그림 설명: {v[3]}", "", "```", v[4], "```", ""]
        open(os.path.join(D, f"{c}.md"), "w", encoding="utf-8").write("\n".join(L))
    zdir = os.path.join(ROOT, "docs")
    out_dir = os.environ.get("ZIP_OUT", zdir)
    refs_lab = os.path.join(ROOT, "assets", "refs")
    for g, cs in groups.items():
        name = f"구조먼저그리기연구실_15_카메라앵글편_그림요청_{g}.zip"
        public = g != "2_컨버팅"
        target = os.path.join(zdir if public else out_dir, name)
        if not public and not ref_dir:
            continue
        with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as z:
            need = set()
            for c in sorted(cs):
                z.write(os.path.join(D, f"{c}.md"), f"requests/{c}.md")
                need.update(CONVS[c]["refs"]); need.update(CONVS[c]["extra"])
            for r in sorted(need):
                if r.startswith("ref_") and r.endswith(".jpg"):
                    src = os.path.join(ref_dir, r) if ref_dir else None
                    if src and os.path.exists(src):
                        z.write(src, f"refs/{r}")
                elif os.path.exists(os.path.join(refs_lab, r)):
                    z.write(os.path.join(refs_lab, r), f"refs/{r}")
            z.writestr("README.txt", "요청문(requests/*.md)마다 Genspark 새 대화를 열고, 적힌 그림을 첨부한 뒤 프롬프트를 순서대로 넣습니다. 결과는 '파일 이름' 그대로 저장해 돌려주세요.\n'첨부할 그림'에 다른 요청문의 결과(예: book_701.webp)가 적혀 있으면 그 그림을 먼저 만든 뒤 첨부합니다.\n")
    return {g: len(cs) for g, cs in groups.items()}

if __name__ == "__main__":
    print(write_all(sys.argv[1] if len(sys.argv) > 1 else None), len(PROMPTS), "장")
