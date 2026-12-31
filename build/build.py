# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 15 · 카메라 앵글 편 — 페이지 빌드.
python3 build/build.py 로 index.html, 01~09 페이지, practice/index.html 을 다시 만든다.
그림 파일(assets/img/{키}.webp)이 있으면 넣고, 없으면 '그림 준비 중' 자리만 둔다."""
import json, os, html, sys
sys.path.insert(0, os.path.dirname(__file__))
from content_a import P1, P2, P3
from content_b import P4, P5, P6
from content_c import P7, P8, P9
from content_make import MAKE
from make_requests import PROMPTS, CONV_OF, attach_of, FIT, GS_FULL
from img_notes import ALT, MAKE_RES, GAL_RES
from cross_shots import SHOTS
from img_notes import PEN, REAL
from meta15 import CH, COLOR, ABBR, K, KG_EDGES, REFS, FLOW, LIMIT

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VER = "v1.0"
DATE = "2026-12-13"
SITE = "https://adminmrobo.github.io/drawing_lab_15/"
BODY_SITE = "https://adminmrobo.github.io/drawing_lab_14/"
TEACH_SITE = "https://adminmrobo.github.io/drawing_lab_12/"
CLOTH_SITE = "https://adminmrobo.github.io/structure_first_drawing_lab_01/"
EXPR_SITE = "https://adminmrobo.github.io/drawing_lab_08/"
REPO = "https://github.com/adminmrobo/drawing_lab_15"
AUTHOR_URL = "https://adminmrobo.github.io/who_am_i/who_am_i.html"
CHARREPO = "https://github.com/adminmrobo/fruitfly-lab-expressions"
SERIES = "구조 먼저 그리기 연구실 15 · 카메라 앵글 편"
E = html.escape
PARTS = [P1, P2, P3, P4, P5, P6, P7, P8, P9]
KG = K
FOOT_LINKS = [("index.html", "목차")] + [(P["file"], f"{P['no']}부") for P in PARTS] + [("practice/index.html", "10부 실전 연습장")]

def footer(pre=""):
    links = " · ".join(f'<a href="{pre}{h}">{E(t)}</a>' for h, t in FOOT_LINKS) + f' · <a href="{REPO}">저장소</a>'
    refs = "".join(f"<tr><td>[{i+1}]</td><td>{E(r['author'])} ({r['year']}). {E(r['title'])}</td><td>{E(r['note'])}</td></tr>" for i, r in enumerate(REFS))
    return f"""<footer><div class="wrap">
<p>작화선생의 나이는 설정대로 20대 후반으로 적습니다. 이 편의 그림은 요청문에 30대 후반으로 적어 만들었고, 2026-12-31에 요청문의 나이만 설정에 맞춰 고쳤습니다.</p>
<h3>출처·참고</h3>
<div class="tbl"><table><thead><tr><th>#</th><th>자료</th><th>어디에 썼나</th></tr></thead><tbody>{refs}</tbody></table></div>
<h3>예시값·설명용 숫자</h3>
<p>세로 화각 35°(실험에 따라 30~60°), 키 1.62m·머리 0.23m 마네킹, 고정값이 맞을 확률(0.8·0.95), 옆선 정보 sin과 앞·옆 정보의 합, 턱 ÷ 이마·발 ÷ 머리 배율과 '2배' 허용 기준, 풀샷과 롱샷을 가르는 40%, 오버더숄더 어깨 비율(20~35%)과 더치 기울기(10~20°), 직접성 cos, 시선 쪽 여백 55%, 색온도별 분위기, 샷별 조명비 한계(1:2·1:3·1:4), 표정 세기 %와 앵글 보정(0.3 × 각), R-T-S-C 일관성 점수, 초당 12장, 성인으로 읽힘 점수, 평가단 점수는 모두 원리를 보이기 위한 예시값입니다. 실제 사진기·도구·그림체마다 다릅니다.</p>
<p>등장인물은 모두 성인입니다(하루·시아·모아는 20대 초반, 작화선생은 20대 후반, 박사는 성인 남성). 교복풍(프레피) 의상은 요즘 유행하는 성인 패션으로 다루며, 요청문에는 성인 나이를 함께 적습니다. 과격한 포즈는 몸에 무리가 가는 자세를 뜻하며 선정적인 연출이 아닙니다. 그림의 수위는 이 프로젝트의 공통 수위 기준(19세 성인물 미만)을 따르고, 노출이 심한 참고 그림은 의상을 고쳐 썼습니다. 다른 작품의 캐릭터를 닮은 그림은 만들지 않습니다.</p>
<p>캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다. 캐릭터 그림: <a href="{CHARREPO}">fruitfly-lab-expressions</a>.</p>
<p>글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p>
<p>{links}</p>
</div></footer>
<script src="{pre}assets/panels.js"></script>
</body></html>
"""

def face(k, e="e13", pre="", cls=""):
    if k == "teacher":
        e = "e01"
    if k in ("x1", "x2", "x3") and e not in ("e01", "e04", "e09", "e13", "e16", "e24"):
        e = "e13"
    n = CH[k][0]
    return f'<img src="{pre}assets/chars/{k}_{e}.webp" alt="{E(n)}" width="96" height="96" loading="lazy"{(" class=%s" % cls) if cls else ""}>'

def has_img(key):
    return os.path.exists(os.path.join(ROOT, "assets", "img", key + ".webp"))

def art(key, alt, ar="16/9", cap=None, pre="", cls=""):
    if key in ALT:
        if cap == alt:
            cap = ALT[key]
        alt = ALT[key]
    cap_html = f"<figcaption>{E(cap)}</figcaption>" if cap else ""
    if has_img(key):
        return f'<figure class="art {cls}" data-img="{key}"><img src="{pre}assets/img/{key}.webp" alt="{E(alt)}" loading="lazy" decoding="async">{cap_html}</figure>'
    return (f'<figure class="art {cls}" data-img="{key}"><div class="ph-art" style="--ar:{ar}" role="img" aria-label="{E(alt)}">'
            f'<b>그림 준비 중 · {key}</b><span>{E(alt)}</span></div>{cap_html}</figure>')

def head(title, desc, og, path, pre=""):
    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:type" content="article"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="{SITE}assets/og/{og}"><meta property="og:url" content="{SITE}{path}"><meta name="twitter:card" content="summary_large_image">
<meta name="author" content="안상선">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{pre}assets/lab.css">
</head>
<body data-root="{pre}">
<div id="prog"></div>
"""

def nav(links, pre=""):
    a = "".join(f'<a href="{h}">{E(t)}</a>' for h, t in links)
    return f'<nav class="top"><div class="row"><a class="logo" href="{pre}index.html">구조 먼저 그리기 <i>· 카메라 앵글 편</i></a><div class="links">{a}</div></div></nav>\n'

def cover(key, cap, cast, pre=""):
    if has_img(key):
        return f'<div class="cover"><div class="frame" data-img="{key}"><img class="art" src="{pre}assets/img/{key}.webp" alt="{E(cap)}" width="1600" height="900" fetchpriority="high" decoding="async"></div></div>\n'
    cells = []
    for x in range(0, 1600, 40):
        for y in range(0, 900, 40):
            if (x // 40 + y // 40) % 2 == 0:
                cells.append(f'<rect x="{x}" y="{y}" width="40" height="40" fill="#f3f6fa"/>')
    px = []
    for i in range(3):  # 픽셀 카메라 세 대(정면·3/4·옆)가 둘레를 도는 그림
        cx, cy = 960 + i * 200, 260 + (i % 2) * 120
        px.append(f'<rect x="{cx}" y="{cy}" width="120" height="80" fill="#1e2f6e"/><rect x="{cx+120}" y="{cy+20}" width="40" height="40" fill="#1e2f6e"/><rect x="{cx+30}" y="{cy+20}" width="40" height="40" fill="#f3e6a2"/><rect x="{cx+20}" y="{cy-20}" width="30" height="20" fill="#e8731a"/>')
    px.append('<rect x="900" y="700" width="560" height="20" fill="#e8731a" opacity=".5"/>')
    imgs = "".join(face(k, e, pre) for k, e in cast)
    return f"""<div class="cover"><div class="frame" data-img="{key}"><svg class="grid" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shape-rendering="crispEdges">{''.join(cells)}{''.join(px)}</svg>
<span class="cap">{E(cap)}</span><span class="badge">표지 그림 준비 중 · {key}</span><div class="cast" style="image-rendering:pixelated">{imgs}</div></div></div>
"""

def three(a, b, c, abbr):
    dl = "".join(f"<dt>{E(x)}</dt><dd>{E(y)}</dd>" for x, y in abbr)
    return f"""<div class="three"><h2>처음 오신 분께 — 세 줄 요약</h2><ul>
<li><b>무엇을</b>: {E(a)}</li><li><b>왜 알아야 하나</b>: {E(b)}</li><li><b>어디에 쓰나</b>: {E(c)}</li></ul>
<p>그림 실력·코드·수식을 몰라도 됩니다. 실험을 눌러 보며 따라오세요.</p>
<details class="abbr"><summary>낱말·약어 풀이 (펼치기)</summary><dl>{dl}</dl></details></div>\n"""

def talk(lines, pre=""):
    out = []
    for k, e, t in lines:
        side = " r" if k in ("moa", "sia", "haru", "teacher") else ""
        out.append(f'<div class="line{side}">{face(k, e, pre)}<div class="bub"><b style="color:var(--c-{COLOR[k]})">{E(CH[k][0])}</b>{E(t)}</div></div>')
    return '<div class="talk">' + "".join(out) + "</div>"

def quiz(q, opts, ans, ok, no):
    b = "".join(f'<button type="button">{E(o)}</button>' for o in opts)
    return f'<div class="quiz" data-ans="{ans}"><div class="qq">확인 퀴즈 — {E(q)}</div><div class="opts">{b}</div><div class="fb" aria-live="polite"></div><span class="qok" hidden>{E(ok)}</span><span class="qno" hidden>{E(no)}</span></div>'

def panel(no, i, p):
    return (f'<div class="panel"><div class="ph"><b>실험 {no}-{i}</b><small>{E(p["note"])}</small></div>'
            f'<div id="pp-{p["key"]}" data-panel="{p["key"]}"></div><div class="ctrl">{p["ctrl"]}</div><div class="readout" aria-live="polite"></div></div>')

def mathbox(m):
    tries = "".join(f"<div>{E(t)}</div>" for t in m["tries"])
    pcs = "".join(f"<tr><td class='m'>{E(a)}</td><td>{E(b)}</td></tr>" for a, b in m["pieces"])
    return f"""<div class="box mathbox"><h4>수식이 어려운 조수가 대신 묻습니다</h4>
<div class="q">{face('haru','e04')}<div><b>조수 하루</b> {E(m['ask'])}</div></div>
<div class="easy"><b>말로 하면</b> — {E(m['words'])}</div>
<div class="try"><b>숫자로 한 번 해 보기</b>{tries}</div>
<p><b>학교 수학으로 보면</b> — {E(m['school'])}</p>
<div class="fx">{E(m['formula'])}</div>
<table><thead><tr><th>식 조각</th><th>뜻</th></tr></thead><tbody>{pcs}</tbody></table>
<div class="q">{face('haru','e16')}<div><b>조수 하루</b> {E(m['comment'])}</div></div></div>"""

def step(P, i, s):
    no = P["no"]
    labels = ["무엇이 문제인가", "그냥 하면 막히는 곳", "이렇게 푼다"]
    why = "".join(f"<li><b>{labels[k]}</b> — {E(x)}</li>" for k, x in enumerate(s["why"]))
    whybox = f'<div class="box why"><h4>왜 이렇게 하나</h4><ol>{why}</ol><div class="easy"><b>쉽게 말하면</b> — {E(s["easy"])}</div></div>'
    calm = talk([("doctor", "e08", "여기서 한 번 멈춰도 괜찮아요. 식이 낯설면 건너뛰고 아래 실험부터 눌러 보세요. 숫자는 실험이 대신 계산해 줍니다.")])
    duo = f'<div class="duo">{whybox}{mathbox(s["math"])}</div>{calm}' if s.get("math") else f'<div style="margin:16px 0">{whybox}</div>'
    solve = "".join(f"<p>{E(x)}</p>" for x in s["solve"])
    img = ""
    if s.get("img"):
        k_, a_, r_ = s["img"]
        img = art(k_, a_, r_, a_, cls="tall" if r_ == "2/3" else "")
    q = s["quiz"]
    return f"""<section class="room" id="{s['id']}"><div class="wrap">
<div class="roomno">{no}부 · {i}단계</div>
<h2>{E(s['title'])}</h2><p class="muted">{E(s['sub'])}</p>
<div class="tags"><span class="tag how">{E(s['how'])}</span><span class="tag day">{E(s['day'])}</span></div>
{duo}
<div class="pair"><div class="box"><h4>일상으로 치면</h4><p>{E(s['daily'])}</p></div><div class="box ml"><h4>그림·촬영 현장에서는</h4><p>{E(s['field'])}</p></div></div>
{talk(s['talk'])}
{panel(no, i, s['panel'])}
<div class="solve"><h4>풀이</h4>{solve}</div>
{img}
<div class="solve"><h4>AI 결과, 그대로 써도 될까?</h4><p>{E(s['ai'][0])}</p><details class="code"><summary>답 보기</summary><p>{E(s['ai'][1])}</p></details></div>
<div class="limit"><b>주의할 점</b> — {E(s['limit'])}</div>
{quiz(q[0], q[1], q[2], q[3], q[4])}
</div></section>
"""

def judge(J):
    rows = ""
    for idx, item in enumerate(J["items"]):
        a, b = J["a"][1][idx], J["b"][1][idx]
        rows += f'<span>{E(item)}</span><span class="bar" title="{J["a"][0]} {a}"><i style="width:{a*10:.0f}%"></i></span><span class="bar" title="{J["b"][0]} {b}"><i style="width:{b*10:.0f}%;background:var(--teal)"></i></span>'
    sa, sb = sum(J["a"][1]), sum(J["b"][1])
    tbl = "".join(f"<tr><td>{E(it)}</td><td>{J['a'][1][k]}</td><td>{J['b'][1][k]}</td></tr>" for k, it in enumerate(J["items"]))
    return f"""<section class="room" id="judge"><div class="wrap"><div class="roomno">스텝 채점</div><h2>{E(J['title'])}</h2>
{talk(J['setup'])}
<div class="judge"><h4>스텝 X1(빛)·X2(기록)·X3(연속성) 채점</h4>
<div class="score"><span></span><b>{E(J['a'][0])}</b><b>{E(J['b'][0])}</b>{rows}</div>
<div class="tbl" style="margin-top:10px"><table><thead><tr><th>항목</th><th>{E(J['a'][0])}</th><th>{E(J['b'][0])}</th></tr></thead><tbody>{tbl}<tr><th>합계</th><th>{sa}</th><th>{sb}</th></tr></tbody></table></div>
{talk(J['comments'])}{talk([("teacher", "e01", "작화선생의 한 줄 평 — " + J['teacher'])])}</div>
{talk(J['result'])}
<p class="hint">점수는 이야기 속 예시입니다. 실제 그림을 평가한 값이 아닙니다.</p>
</div></section>
"""

def summary(P):
    rows = "".join(f"<tr><td>{E(a)}</td><td>{E(b)}</td><td>{E(c)}</td></tr>" for a, b, c in P["summary"])
    return f"""<section id="sum"><div class="wrap"><h2>{P['no']}부 정리</h2>
<div class="tbl"><table><thead><tr><th>주제</th><th>한 줄</th><th>작업에서는</th></tr></thead><tbody>{rows}</tbody></table></div></div></section>
"""

def outro(P):
    return f"""<section id="outro"><div class="wrap"><h2>다음으로</h2>{talk(P['outro'])}
<div class="next"><a href="{P['prev'][0]}">{E(P['prev'][1])}</a><a href="{P['next'][0]}">{E(P['next'][1])}</a></div></div></section>
"""

def failcard(f):
    fixed = f'<div class="pair" style="margin-top:10px"><div>{art(f["key"], f["alt"], f["ar"], "실패 그림")}</div><div>{art(f["fix_key"], f["fix_alt"], f["ar"], "고친 그림 — 고치는 조각을 넣어 다시 만든 결과")}</div></div>'
    return f"""<div class="failcard" id="{f['key'].split('_')[0]}"><h3>{E(f['title'])}</h3>
<p><span class="chip">요청</span>{E(f['asked'])}</p>
{fixed}
<p><span class="chip">증상</span>{E(f['symptom'])}</p>
{quiz(f['q'], f['opts'], f['ans'], f['ok'], f['no'])}
<p><span class="chip">연결된 원리</span><a href="{f['link'][0]}">{E(f['link'][1])}</a></p>
<div class="promptbox"><b>고치는 프롬프트 조각</b><pre>{E(f['fix'])}</pre><button type="button" class="btn copy">복사하기</button></div></div>"""

# ---------------- 원고 예제
def quote_section(P):
    qs = P.get("quotes")
    if not qs:
        return ""
    out = f"""<section class="room" id="book"><div class="wrap"><div class="roomno">{P['no']}부 · 원고 예제</div><h2>원고 예제와 연구실 버전</h2>
<p class="muted">원고(교열 01판)의 예제 프롬프트를 원문 그대로 싣고, 이 부에서 배운 카메라 값을 더한 연구실 버전을 덧붙였습니다.</p>"""
    for q in qs:
        var = f'<p><b>{E(q["var_label"])}</b></p><pre>{E(q["var"])}</pre>' if q.get("var") else ""
        lab = f'<div class="promptbox"><b>연구실 버전 — 이 편의 카메라 값을 더해 다시 쓴 문장</b><pre>{E(q["lab"])}</pre><button type="button" class="btn copy">복사하기</button></div>' if q.get("lab") else ""
        note = f'<p class="hint">{E(q["note"])}</p>' if q.get("note") else ""
        out += f"""<div class="quote"><b>{E(q['title'])}</b> <span class="chip">{E(q['where'])}</span><p><b>① 프롬프트 원문</b></p><pre>{E(q['orig'])}</pre>{var}</div>{lab}{note}"""
    return out + "</div></section>"

# ---------------- 선 넘었다
def cross_story():
    """'선 넘었다'를 처음 소개하는 1부에만 싣는 짧은 이야기."""
    lines = [
        ("fruitfly", "e04", "좋아요, 다음! 이번엔 더 과감하게 가 봅시다!"),
        ("jupanbot", "e07", "샷 이름은 다 외웠습니다. 남은 건 포즈뿐이에요. 점프하면서 돌고, 뒤로 젖히고…"),
        ("haru", "e04", "잠깐만요. 계속 받아 주면 끝이 없겠어요. 오늘 규칙부터 정해요."),
        ("sia", "e01", "저는 세 번까지요. 그다음은 몸이 아니라 카메라가 움직여야 해요."),
        ("moa", "e01", "저는 네 번이요. 마지막 한 번은 꼭 \"이번이 마지막이에요\"라고 말할게요."),
        ("teacher", "e01", "저도 네 번. 하루는 다섯 번까지 받아 준대요. 그 너머는 \"선 넘었다\"예요."),
        ("x2", "e01", "제가 슬레이트에 요청 횟수를 적을게요. 숫자가 넘으면 바로 빨간 줄입니다."),
        ("doctor", "e01", "선을 넘으면 포즈를 더 세게 하지 말고, 카메라를 옮기자. 같은 느낌을 몸이 아니라 앵글로 만든다."),
        ("fruitfly", "e08", "…알겠습니다. 그럼 한 번 해 볼까요? 주판봇, 첫 요청!"),
    ]
    return ('<h3>이야기 — 촬영장에 생긴 규칙</h3>' + talk(lines)
            + '<p class="hint"><i>요청이 점점 세지자 모델들이 횟수를 정하고, 박사가 카메라로 대신하자고 말합니다.</i></p>\n')

def cross_section(P):
    c = P.get("cross")
    if not c:
        return ""
    no = P["no"]; ok, ng, pen, fx = SHOTS[no]
    have = lambda k: os.path.exists(os.path.join(ROOT, "assets", "img", k + ".webp"))
    imgs = [f"cr{no:02d}_{i}" for i in range(1, len(c["reqs"]) + 1)] + [f"cr{no:02d}_ng", f"cr{no:02d}_fix"]
    spec = json.dumps(dict(model=c["model"], who=c["who"], reqs=c["reqs"], line=c["line"], scold=c["scold"], fix=c["fix"],
                           imgs=imgs, have=[have(k) for k in imgs], pen=pen, marks=PEN.get(no, []), real=REAL.get(no, ""), pre="assets/img/"), ensure_ascii=False)
    lim = LIMIT[c["model"]]
    return f"""<section class="room" id="cross"><div class="wrap"><div class="roomno">{P['no']}부 · 쉬어 가기</div><h2>몇 번은 OK, 넘으면 "선 넘었다"</h2>
{cross_story() if P["no"] == 1 else ""}<div class="cross"><p>{E(CH[c['who']][0])}의 요청이 점점 세집니다. {E(CH[c['model']][0])}는 <b>{lim}번</b>까지 받아 줍니다. 마지막 한 번은 "이번이 마지막이에요". 그 너머는 — 포즈 대신 카메라를 옮깁니다.</p>
<div class="panel"><div class="ph"><b>요청 횟수 슬레이트</b><small>스텝 X2가 셉니다</small></div><div data-panel="cross" data-spec="{E(spec)}"></div><div class="ctrl"></div><div class="readout" aria-live="polite"></div></div></div>
{art(c['img'], PROMPTS[c['img']][3], "16/9", "선 넘었다 — 말리는 순간") if c.get('img') else ""}
</div></section>"""

# ---------------- 피팅 촬영 갤러리
REFS_DL = ["haru_anime_base.png", "sia_anime_base.png", "moa_anime_base.png", "ref_teacher_sheet.png", "haru_sheet.png", "sia_sheet.png", "moa_sheet.png", "doctor_sheet.png", "fruitfly_sprites_6.png", "jupanbot_ref_genspark_v0.png"]
PART_FILE = {1: "01_six_parts.html", 2: "02_yaw.html", 3: "03_pitch.html", 4: "04_shot.html", 5: "05_gaze_light.html",
             6: "06_expression.html", 7: "07_motion.html", 8: "08_shot_sheet.html", 9: "09_failure_lab.html"}
PART_TIE = {1: ("s1", "옆·위아래·샷 세 값이 프롬프트의 '구도' 조각에 그대로 들어갑니다."),
            5: ("s1", "카메라를 보느냐 비켜 보느냐에 따라 같은 앵글에서도 말을 거는 컷과 생각에 잠긴 컷이 갈립니다."),
            6: ("s2", "컷1과 컷2는 카메라를 그대로 두고 표정 세기(%)만 바꿨습니다."),
            7: ("s4", "컷2의 포즈 변주는 동작 라이브러리에 한 줄씩 쌓입니다."),
            8: ("s4", "카메라 값이 같으니 두 컷을 일관성 점검표로 나란히 볼 수 있습니다."),
            9: ("s1", "다섯 줄 진단의 ① 카메라 값을 이 세 값으로 먼저 확인합니다.")}

def _num(v):
    try:
        return float(str(v).replace("°", "").replace("−", "-"))
    except ValueError:
        return None

def angle_note(r, part):
    import math
    y, p, shot = _num(r["옆 회전(요)"]), _num(r["위아래(피치)"]), r["샷"]
    L = []
    if y is not None:
        a = abs(y)
        if a == 0:
            t, st = f"정면(옆 회전 0°) — 얼굴 폭이 그대로 보이고 좌우가 대칭입니다.", "s1"
        elif a <= 60:
            t, st = f"3/4 뷰(옆 회전 {y:g}°) — 얼굴 폭이 cos {a:g}° ≈ {math.cos(math.radians(a)):.2f}배로 줄고, 앞모습과 옆선이 함께 보입니다.", "s4"
        elif a <= 120:
            t, st = f"옆모습(옆 회전 {y:g}°) — 코·턱·가슴의 옆선이 가장 또렷합니다.", "s3"
        else:
            t, st = f"뒤쪽(옆 회전 {y:g}°) — 등과 어깨선이 주인공이고, 얼굴은 어깨 너머로만 보입니다.", "s1"
        L.append((2, st, "옆 회전", t))
    if p is not None:
        if p <= -30:
            t, st = f"강한 로우(위아래 {p:g}°) — 웜즈아이에 가까워 다리와 턱이 크게 늘어납니다. 허용 범위 안인지 확인합니다.", "s4"
        elif p < 0:
            t, st = f"로우 앵글(위아래 {p:g}°) — 가까운 턱·다리가 조금 커져 당당해 보입니다.", "s2"
        elif p == 0:
            t, st = "눈높이(위아래 0°) — 지평선이 눈 높이에 지나고 몸의 비율이 그대로입니다.", "s1"
        else:
            t, st = f"하이 앵글(위아래 +{p:g}°) — 머리가 커 보이고 다리가 짧아져 작고 친근해 보입니다.", "s3"
        L.append((3, st, "위아래", t))
    if shot and shot not in ("—", "샷"):
        if "클로즈업" in shot:
            t, st = f"{shot} — 얼굴과 표정이 화면을 채웁니다.", "s1"
        elif "미디엄" in shot or "니샷" in shot:
            t, st = f"{shot} — 누구인지와 무엇을 입었는지를 함께 설명합니다.", "s2"
        elif "롱샷" in shot:
            t, st = f"{shot} — 사람보다 공간과 이야기가 먼저 보입니다.", "s3"
        else:
            t, st = f"{shot} — 머리부터 발끝까지 옷과 자세가 모두 보입니다.", "s3"
        L.append((4, st, "샷", t))
    items = []
    for no, st, lab, t in L:
        strong = (no == part)
        link = f' <a href="{PART_FILE[no]}#{st}">{no}부 단계 {st[1]}</a>'
        items.append(f'<li>{"<b>" if strong else ""}{E(lab)}: {E(t)}{"</b> ← 이 부의 원리" if strong else ""}{link}</li>')
    tie = ""
    if part in PART_TIE:
        st, t = PART_TIE[part]
        tie = f'<p style="margin:6px 0 0">{part}부와 이어지는 곳: {E(t)} <a href="#{st}">단계 {st[1]}</a></p>'
    return ('<div style="background:#f4f8fc;border-left:4px solid var(--c-doc, #2b6cb0);padding:8px 12px;border-radius:6px;margin:8px 0">'
            '<b>이 컷의 카메라 앵글</b><ul style="margin:4px 0 0 18px;padding:0">' + "".join(items) + "</ul>" + tie + "</div>")

def gal_card(f):
    r, no = f["row"], f["no"]
    cam = f'<div class="cam"><span>옆 {E(r["옆 회전(요)"])}°</span><span>위아래 {E(r["위아래(피치)"])}°</span><span>{E(r["샷"])}</span><span>{E(r["의상 라인(타깃 연령)"])}</span></div>'
    ar = "16/9" if ("+" in r["모델"] or no == "59") else "2/3"
    pics = "".join(art(k, PROMPTS[k][3], ar, cap) for k, cap in ((f"f{no}_1", "컷1 · " + r["컷1 표정"]), (f"f{no}_2a", "컷2 포즈만"), (f"f{no}_2", "컷2 · " + r["컷2 표정"])))
    fix = r["수위·체형 조치"]
    fixh = f'<p class="hint">의상·구도 조치: {E(fix)}</p>' if fix and fix != "없음" else ""
    src = "참고 그림 없이 새로 만든 40대 라인 컷" if f["extra"] else f"참고 그림 {no}번의 카메라·포즈만 가져온 컨버팅"
    res = f'<p style="background:#fff7ec;border-left:4px solid var(--orange);padding:8px 12px;border-radius:6px">{E(GAL_RES[no])}</p>' if no in GAL_RES else ""
    return f"""<div class="failcard" id="fit{no}"><h3>{E(r['모델'])} · {E(r['포즈'])} → {E(r['컷2 포즈(변주)'])}</h3>{cam}
{angle_note(r, f["part"])}<div class="gal">{pics}</div>{fixh}{res}
<details class="code" open><summary>이 컷을 만든 프롬프트 (컷1 → 컷2 포즈 → 컷2 표정, 같은 대화에서 차례로)</summary>
<p class="hint">{E(src)} · 첨부: {E(attach_of(f'f{no}_1'))}</p>
<div class="promptbox"><b>컷1</b><pre>{E(PROMPTS[f'f{no}_1'][4])}</pre><button type="button" class="btn copy">복사하기</button></div>
<div class="promptbox"><b>컷2 — 포즈만</b><pre>{E(GS_FULL.get(f'f{no}_2a', PROMPTS[f'f{no}_2a'][4]))}</pre><button type="button" class="btn copy">복사하기</button></div>
<div class="promptbox"><b>컷2 — 표정만</b><pre>{E(GS_FULL.get(f'f{no}_2', PROMPTS[f'f{no}_2'][4]))}</pre><button type="button" class="btn copy">복사하기</button></div></details></div>"""

def gallery_section(P):
    fs = [f for f in FIT if f["part"] == P["no"]]
    if not fs:
        return ""
    out = f"""<section class="room" id="fitting"><div class="wrap"><div class="roomno">{P['no']}부 · 피팅 촬영 갤러리</div><h2>피팅 촬영 갤러리 — 카메라는 그대로, 포즈와 표정만 바꾼 두 컷</h2>
<p class="muted">이 부의 원리를 쓰는 피팅 컷 {len(fs)}장(컷 {len(fs) * 3}장)입니다. 참고 그림에서는 카메라 값·포즈·빛의 분위기만 가져오고, 얼굴·머리·고정 장식은 연구실 모델의 것으로 바꿨습니다. 컷2는 같은 대화에서 포즈 → 표정 순서로 한 가지씩 바꿔 만듭니다.</p>"""
    head_, rest = fs[:2], fs[2:]
    out += "".join(gal_card(f) for f in head_)
    if rest:
        out += f'<details class="code"><summary>나머지 피팅 컷 {len(rest)}장 펼치기 (컷 {len(rest) * 3}장)</summary>' + "".join(gal_card(f) for f in rest) + "</details>"
    return out + "</div></section>"

def resbox(t):
    return f'<p style="background:#fff7ec;border-left:4px solid var(--orange);padding:8px 12px;border-radius:6px">{E(t)}</p>' if t else ""

def make_section(P):
    tasks = MAKE.get(P["no"])
    if not tasks:
        return ""
    refs = " · ".join(f'<a href="assets/refs/{f}" download>{f.replace(".png", "")}</a>' for f in REFS_DL)
    out = f"""<section class="room" id="make"><div class="wrap"><div class="roomno">{P['no']}부 · 직접 만들기</div><h2>프롬프트로 직접 만들어 보기</h2>
<div class="box"><p>이 부에서 배운 원리를 그림 생성 AI(Genspark 등)로 직접 확인합니다. <b>A</b>는 이 페이지 그림을 만드는 프롬프트(그림이 들어오면 그 그림을 만든 문장 그대로), <b>B</b>는 원리를 하나 빼거나 바꾼 비교 문장입니다.</p>
<ol style="margin:6px 0 0;padding-left:20px"><li>새 대화를 열고 아래 '첨부'에 적힌 참고 그림을 올립니다.</li><li>A를 붙여 넣어 만들고, 확인표로 결과를 점검합니다.</li><li>B는 <b>같은 대화</b>에 이어 붙입니다('Same image. Change only: …'). 구도가 흔들리면 'keep the same framing'을 덧붙이고, 차이가 약하면 A 그림을 첨부해 새 대화에서 다시 해 봅니다.</li><li>결과는 매번 다릅니다. 확인표가 맞으면 성공입니다.</li></ol>
<p class="hint" style="margin-top:8px">참고 그림 내려받기: {refs}</p></div>"""
    for i, t in enumerate(tasks, 1):
        A = PROMPTS[t["key"]][4]
        att = attach_of(t["key"])
        ar = "16/9" if "16:9" in A.split("\n")[0] else "2/3"
        alt = PROMPTS[t["key"]][3]
        B = PROMPTS[t["b_key"]][4]
        balt = PROMPTS[t["b_key"]][3]
        chk = "".join(f'<li>{E(c)}' + (f' <a href="{l}">원리 보기</a>' if l else "") + "</li>" for c, l in t["check"])
        out += f"""<div class="failcard" id="make{i}"><h3>실습 {i} · {E(t['title'])}</h3><p>{E(t['goal'])}</p>
<div class="pair"><div class="promptbox"><b>A — 이 페이지 그림을 만드는 프롬프트</b><p class="hint">첨부: {E(att)}</p><pre>{E(A)}</pre><button type="button" class="btn copy">복사하기</button></div>
<div>{art(t['key'], alt, ar, "A 결과 — Genspark로 만든 그림")}</div></div>
<div class="pair"><div class="promptbox"><b>{E(t['b_title'])}</b><p class="hint">A 결과({E(t['key'])}.webp)를 첨부하고 같은 대화에서</p><pre>{E(B)}</pre><button type="button" class="btn copy">복사하기</button></div><div>{art(t['b_key'], balt, ar, "B 결과")}</div></div>
<h4>결과에서 확인할 것</h4><ol>{chk}</ol>{resbox(MAKE_RES.get(t['key']))}</div>"""
    if not any(t['key'] in MAKE_RES for t in tasks):
        out += resbox("실제 결과: 아직 그림을 받지 않았습니다. A·B 그림이 들어오면 실습마다 나란히 놓고 실제로 무엇이 달라졌는지(또는 달라지지 않았는지) 적습니다.")
    return out + "</div></section>"

def flow_strip(cur=None, pre=""):
    files = {P["no"]: P["file"] for P in PARTS}
    files[10] = "practice/index.html"
    cells = []
    for n, t, _, _ in FLOW:
        mark = ' style="border-color:var(--orange);background:var(--orange-soft)"' if n == cur else ""
        cells.append(f'<a href="{pre}{files[n]}"{mark}><b>{n}부</b>{E(t)}</a>')
    return '<div class="flowgrid" style="grid-template-columns:repeat(auto-fit,minmax(110px,1fr));margin-top:16px">' + "".join(cells) + "</div>"

# ---------------- 지식 색인
def kg_block(page, pages):
    nodes = [dict(id="lab:" + i, type=t, label=dict(ko=ko, en=en), page=p, anchor=a, definition=dict(ko=d), source="lab:work/structure_first_drawing_15")
             for i, t, ko, en, p, a, d in KG if p in pages]
    ids = {n["id"] for n in nodes}
    edges = [dict(s="lab:" + s, p=p, o="lab:" + o) for s, p, o in KG_EDGES if "lab:" + s in ids and "lab:" + o in ids]
    raw = dict(version="1.3", page=page, series=SERIES, nodes=nodes, edges=edges)
    ld = {"@context": {"@vocab": "urn:lab:", "skos": "http://www.w3.org/2004/02/skos/core#", "schema": "https://schema.org/"},
          "@graph": [{"@id": "urn:" + n["id"], "@type": n["type"], "skos:prefLabel": [{"@value": n["label"]["ko"], "@language": "ko"}, {"@value": n["label"]["en"], "@language": "en"}],
                      "skos:definition": n["definition"]["ko"], "schema:url": SITE + n["page"] + n["anchor"]} for n in nodes]}
    meta = dict(title=page, series=SERIES, creator=[dict(name="안상선", role="author", affiliation="(주)M-Robo")], date=DATE, version=VER, license="캐릭터·그림 무단 사용 금지")
    J = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
    return f"""<section id="kg"><div class="wrap"><h2>지식 색인 — 이 페이지의 낱말 찾기</h2>
<p class="muted">이 페이지에 나온 개념·방법·비유·쓰임을 모았습니다. 검색하고, "설명 보러 가기"로 본문에 돌아갑니다.</p><div id="kg-mount"></div></div></section>
<section id="export"><div class="wrap"><h2>온톨로지·서지 꾸러미 내려받기</h2>
<p class="muted">지식 색인을 출처와 함께 파일로 내려받습니다. 서지 관리는 BibTeX·RIS, 온톨로지 편집은 Turtle, 그래프 도구는 CSV, 여러 페이지 합치기는 kg.json입니다.</p><div id="export-mount"></div></div></section>
<script type="application/json" id="kg-raw">{J(raw)}</script>
<script type="application/ld+json" id="kg-ld">{J(ld)}</script>
<script type="application/json" id="refs-csl">{J(REFS)}</script>
<script type="application/json" id="page-meta">{J(meta)}</script>
"""

def build_part(P):
    t = f"{SERIES} {P['no']}부 — {P['title']}"
    s = head(t, P["desc"], P["og"], P["file"])
    navl = [(f"#{x['id']}", f"{k+1}단계") for k, x in enumerate(P["steps"])]
    if P.get("fails"):
        navl += [("#fails", "실패 8종")]
    navl += [("#book", "원고 예제")]
    if any(f["part"] == P["no"] for f in FIT):
        navl += [("#fitting", "피팅 갤러리")]
    navl += [("#cross", "선 넘었다"), ("#make", "직접 만들기"), ("#judge", "평가"), (P["next"][0], "다음 →")]
    s += nav(navl)
    s += cover(P["cover_key"], P["cover_cap"], P["cover_cast"])
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">{E(P['kicker'])}</span><h1>{E(P['title'])}</h1><p class="lead">{E(P['lead'])}</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three(*P['three'], ABBR)}</div></section>
<section><div class="wrap"><h2>오늘의 과제</h2>{talk(P['intro'])}{flow_strip(P['no'])}</div></section>
"""
    for k, st in enumerate(P["steps"]):
        s += step(P, k + 1, st)
    if P.get("fails"):
        s += f'<section class="room" id="fails"><div class="wrap"><div class="roomno">{P["no"]}부 · 실패 8종</div><h2>카메라 실패 8종 진단</h2><p class="muted">요청과 실패한 그림을 나란히 보고, 처음 걸리는 점검 줄을 고른 뒤 연결된 원리와 고치는 문장 조각을 확인합니다. 오른쪽은 고치는 조각을 넣어 다시 만든 그림입니다.</p>'
        s += "".join(failcard(f) for f in P["fails"])
        d = P["drift"]
        s += f'<div class="failcard" id="drift"><h3>{E(d["title"])}</h3>' + "".join(f"<p>{E(x)}</p>" for x in d["body"]) + panel(P["no"], 2, d["panel"]) + '<p><span class="chip">연결된 원리</span><a href="03_pitch.html#s3">3부 3단계 하이 앵글</a> · <a href="01_six_parts.html#s4">1부 4단계 정규화</a></p></div></div></section>'
    s += quote_section(P)
    s += gallery_section(P)
    s += cross_section(P)
    s += make_section(P)
    s += judge(P["judge"]) + summary(P) + outro(P)
    s += kg_block(P["file"].replace(".html", ""), [P["file"]])
    s += footer()
    open(os.path.join(ROOT, P["file"]), "w").write(s)

def build_index():
    t = f"{SERIES} — 정면·3/4·로우·하이·9가지 샷·시선과 빛·표정 세기·움직임·샷 시트"
    d = "인물은 그대로 두고 카메라만 옮긴다. 옆 회전·위아래·거리 세 숫자로 캐릭터의 인상을 바꾸고, 시선과 빛, 표정 세기를 함께 적고, 샷 시트로 다시 찍을 수 있게 남기는 피팅몰 촬영 실습."
    s = head(t, d, "og_index.jpg", "index.html")
    s += nav([("#howto", "읽는 법"), ("#demo", "카메라 실험"), ("#parts", "편 목록"), ("#map", "전체 흐름"), ("#fitting", "피팅 촬영"), ("#cross", "선 넘었다"), ("#cast", "등장인물"), ("#source", "원리와 출처")])
    s += cover("cover_index", "피팅몰 촬영 스튜디오 · 감독 초파리, 촬영기사 박사·주판봇, 스텝 X1~X3, 모델 하루·시아·모아·작화선생", [("fruitfly", "e09"), ("doctor", "e20"), ("haru", "e15"), ("sia", "e13"), ("moa", "e19"), ("teacher", "e01"), ("jupanbot", "e16")])
    cards = [("haru", "e15", "1관 · 1부 · 모델 하루", "프롬프트 여섯 조각", "주제·표현·구도·조명·배경·제약, 한 조각만 고치기, 멀티모달, 정규화."),
             ("sia", "e13", "1관 · 2부 · 모델 시아", "옆으로 돌기", "정면·3/4·옆, 보이는 폭 cos, 옆선, 3/4가 쓰이는 까닭."),
             ("moa", "e19", "1관 · 3부 · 모델 모아", "위아래로", "눈높이와 지평선, 로우 앵글의 변형, 하이 앵글, 웜즈아이의 허용 범위."),
             ("haru", "e19", "2관 · 4부 · 모델 하루", "거리: 9가지 샷", "담기는 높이, 미디엄, 풀과 롱, 오버더숄더와 더치."),
             ("teacher", "e01", "2관 · 5부 · 모델 작화선생·시아", "시선과 빛", "나를 보는 눈, 비켜 보는 눈과 여백, 색온도, 조명비."),
             ("sia", "e15", "2관 · 6부 · 모델 셋", "표정 세기 × 앵글", "감정 시트, 세기 %, 조합, 앵글이 바꾸는 표정."),
             ("fruitfly", "e09", "3관 · 7부 · 모델 넷", "움직임을 찍는 카메라", "키 포즈 세 장, 동작별 카메라 자리, 앞 여백, 동작 기록."),
             ("x2", "e16", "3관 · 8부 · 모델 넷", "샷 시트와 사양서", "JSON 사양서, 샷 시트 한 줄, 파일 이름, 일관성 점검."),
             ("jupanbot", "e20", "3관 · 9부 · 전원", "실패 사례 실험실", "진단 다섯 줄, 실패 8종, 교복풍 의상과 나이."),
             ("doctor", "e16", "10부 · 마지막 장", "실전 연습장", "촬영 세트장·샷 감별대·샷 문장 공방·진단 데스크.")]
    files = [P["file"] for P in PARTS] + ["practice/index.html"]
    cardh = "".join(f'<a class="card" href="{files[i]}">{face(k, e)}<span class="n">{E(n)}</span><h3>{E(h)}</h3><p>{E(p)}</p></a>' for i, (k, e, n, h, p) in enumerate(cards))
    from collections import Counter
    lines = Counter()
    for f in FIT:
        ln_ = f["row"]["의상 라인(타깃 연령)"]
        lines["기본의상" if ln_.startswith("기본") else ln_[:3]] += 1
    models = Counter()
    for f in FIT:
        for m in f["row"]["모델"].split("+"):
            models[m.strip()] += 1
    fit_rows = "".join(f'<tr><td><a href="{PARTS[f["part"]-1]["file"]}#fit{f["no"]}">{E(f["no"])}</a></td><td>{E(f["row"]["모델"])}</td><td>{E(f["row"]["의상 라인(타깃 연령)"])}</td><td>{E(f["row"]["옆 회전(요)"])}° · {E(f["row"]["위아래(피치)"])}° · {E(f["row"]["샷"])}</td><td>{E(f["row"]["포즈"])} → {E(f["row"]["컷2 포즈(변주)"])}</td><td>{f["part"]}부</td></tr>' for f in FIT)
    sA = sum(1 for f in FIT if f["row"]["세트"] == "A")
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">연구실 특별편 · 그리기와 렌더링 · 열다섯 번째 편</span>
<h1>구조 먼저 그리기 연구실 15<br>카메라 앵글로 보는 캐릭터 제작</h1>
<p class="lead">연구실이 하루 동안 <b>피팅몰 촬영 스튜디오</b>가 됩니다. 감독은 초파리, 촬영기사는 박사와 주판봇, 스텝은 X1·X2·X3, 피팅 모델은 하루·시아·모아·작화선생. 핵심 문장은 하나입니다 — <b>"캐릭터는 그대로, 카메라만 옮긴다."</b> 카메라 위치를 <b>옆 회전·위아래·거리</b> 세 숫자로 적고, 시선과 빛과 표정 세기를 함께 정하고, 샷 시트로 다시 찍을 수 있게 남깁니다. 가끔 감독과 촬영기사가 과격한 포즈를 요청하는데, 모델들은 몇 번은 받아 주지만 넘으면 "선 넘었다"고 혼냅니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three("카메라 값(옆 회전·위아래·거리)으로 캐릭터의 인상을 바꾸고, 9가지 샷·시선·빛·표정 세기를 함께 설계하고, 움직이는 컷, 샷 시트와 사양서까지 정리합니다.", "같은 캐릭터도 카메라가 어디 있느냐에 따라 당당해 보이기도, 작아 보이기도, 다른 사람처럼 보이기도 합니다. 앵글 낱말은 몸의 비율을 실제로 바꾸는 명령이라, 숫자로 적지 않으면 그림이 흔들립니다.", "캐릭터 시트와 턴어라운드, 피팅몰 상품 컷, 광고·회상 장면, 움직이는 상품 컷과 짧은 영상, 팀이 함께 쓰는 샷 시트에 씁니다.", ABBR)}</div></section>
<section id="howto"><div class="wrap"><h2>읽는 순서와 시간</h2><div class="box"><ul style="margin:0;padding-left:20px">
<li><b>처음부터 차례로</b>(권장): 부마다 실험을 눌러 보며 25~35분, 전체 5시간 안팎입니다. 1관(1~3부 카메라 앞에 서기) → 2관(4~6부 거리와 시선) → 3관(7~9부 시트로 남기기) → 10부 실전 연습장.</li>
<li><b>앞 편을 안 봤다면</b>: 바로 읽어도 됩니다. 렌즈와 화각·삼분할은 <a href="{BODY_SITE}">14 몸 부품 편</a> 7부, 작화선생의 첫 수업은 <a href="{TEACH_SITE}">12 작화선생 교실</a>, 감정의 세기는 <a href="{EXPR_SITE}">08 감정 세기 편</a>, 옷 주름과 피팅의 깊은 원리는 <a href="{CLOTH_SITE}">01 옷장 편</a>에 있습니다.</li>
<li><b>AI 그림이 급하다면</b>: 1부(여섯 조각) → 8부(샷 시트) → 9부(진단) → 10부. 막히는 곳은 2~6부의 해당 단계로 되짚어 보세요.</li>
<li>부마다 <b>원고 예제와 연구실 버전</b>, <b>피팅 촬영 갤러리</b>, <b>선 넘었다</b>, <b>프롬프트로 직접 만들어 보기 2개</b>가 있습니다. 그림은 Genspark로 만들어 실었습니다.</li>
<li>각 부 끝의 <b>스텝 채점</b>은 이야기 속 예시 점수입니다. 확인 퀴즈와 실전 연습장 미션으로 스스로 점검하세요.</li></ul></div></div></section>
<section id="demo"><div class="wrap"><h2>카메라 실험 — 인물은 그대로, 카메라만 옮긴다</h2>
<div class="panel"><div class="ph"><b>카메라 세 숫자</b><small>{E("옆 회전·위아래·거리를 움직여 보세요")}</small></div><div data-panel="p0_demo"></div><div class="ctrl">{__import__("ctrl15").CTRL["p0_demo"][1]}</div><div class="readout" aria-live="polite"></div></div></div></section>
<section id="parts"><div class="wrap"><h2>편 목록</h2>
<p class="muted">감독은 초파리, 촬영기사는 박사(해설)와 주판봇, 스텝은 X1(빛)·X2(기록)·X3(연속성), 피팅 모델은 하루·시아·모아·작화선생입니다.</p>
<div class="cards">{cardh}</div></div></section>
<section id="map"><div class="wrap"><h2>전체 흐름 — 1부부터 10부까지 이어지는 순서</h2>{flow_strip()}
<div class="tbl" style="margin-top:16px"><table><thead><tr><th>부</th><th>제목</th><th>이 부를 배우는 까닭</th><th>핵심</th></tr></thead><tbody>
{''.join(f"<tr><td>{n}</td><td>{E(t_)}</td><td>{E(a)}</td><td>{E(b)}</td></tr>" for n, t_, a, b in FLOW)}</tbody></table></div>
<h3 style="margin-top:22px">한눈에 보는 카메라의 수 (예시)</h3>
<div class="tbl"><table><thead><tr><th>주제</th><th>기억할 수</th><th>배우는 곳</th></tr></thead><tbody>
<tr><td>멀티모달</td><td>모두 맞을 확률 = p^n · 0.8^6 = 0.26, 0.95^6 = 0.74</td><td><a href="01_six_parts.html#s3">1부</a></td></tr>
<tr><td>옆 회전</td><td>보이는 폭 ≈ 폭 × cos · 3/4는 cos + sin = 1.41</td><td><a href="02_yaw.html">2부</a></td></tr>
<tr><td>위아래</td><td>화면 크기 ∝ 1 ÷ 거리 · 발 ÷ 머리 2배 이하</td><td><a href="03_pitch.html">3부</a></td></tr>
<tr><td>거리</td><td>담기는 높이 = 2 × 거리 × tan(화각 ÷ 2) · 35°에서 전신은 약 2.6m</td><td><a href="04_shot.html">4부</a></td></tr>
<tr><td>빛</td><td>5500K 한낮 · 단계 = log₂(조명비) · 클로즈업은 1:2 안쪽</td><td><a href="05_gaze_light.html">5부</a></td></tr>
<tr><td>표정</td><td>표정 = 기본 + 세기 × 변화량 · 보이는 미소 ≈ 미소 + 0.3 × 각</td><td><a href="06_expression.html">6부</a></td></tr>
<tr><td>움직임</td><td>프레임 수 = 초 × 초당 장수 · 2초 × 12 = 24</td><td><a href="07_motion.html#s4">7부</a></td></tr>
</tbody></table></div></div></section>
<section id="fitting"><div class="wrap"><h2>피팅 촬영 — 참고 그림 {len([f for f in FIT if not f['extra']])}장을 연구실 모델로</h2>
<div class="box"><p>이번 편의 모델은 <b>피팅 모델</b>입니다. 기존 의상은 A세트({sA}장, 카메라 + 기본의상 + 색다른 포즈)에서만 쓰고, 나머지는 B세트(카메라 + 피팅몰 의상 + 색다른 포즈)입니다. 피팅몰 의상은 <b>10대~40대 타깃</b> 라인으로 나눴고(라인은 '누가 사 입는 옷'이라는 뜻, 입는 모델은 모두 성인), 40대 라인은 작화선생이 맡아 4장을 더 만들었습니다.</p>
<p>참고 그림 한 장에서 <b>두 컷</b>을 만듭니다. 컷1은 참고 그림의 카메라 값과 포즈를 연구실 모델로 바꾼 컷, 컷2는 같은 옷·같은 카메라에서 포즈와 표정만 바꾼 컷입니다(중간의 '포즈만 바꾼 컷'도 함께 남깁니다). 참고 그림의 인물 얼굴·머리·원작 의상·글자는 가져오지 않습니다. 노출이나 몸 강조가 심한 참고 그림은 의상과 구도를 고쳐 썼습니다. 참고 그림 자체는 이 사이트와 저장소에 싣지 않습니다.</p>
<p class="hint">모델별: {E(' · '.join(f'{k} {v}' for k, v in models.most_common()))} · 의상 라인별: {E(' · '.join(f'{k} {v}' for k, v in lines.most_common()))}</p></div>
<details class="code" style="margin-top:12px"><summary>피팅 컷 전체 목록 펼치기 ({len(FIT)}장 × 3컷)</summary><div class="tbl"><table><thead><tr><th>번호</th><th>모델</th><th>의상 라인</th><th>카메라</th><th>컷1 → 컷2 포즈</th><th>부</th></tr></thead><tbody>{fit_rows}</tbody></table></div></details></div></section>
<section id="cross"><div class="wrap"><h2>몇 번은 OK, 넘으면 "선 넘었다"</h2>
<div class="cross"><p>감독 초파리와 촬영기사 주판봇은 욕심이 나면 과격한 포즈를 요청합니다. <b>과격하다는 것은 몸에 무리가 가거나 위험한 자세, 지나친 앵글</b>이라는 뜻입니다. 모델들은 처음 몇 번은 OK하고 실제로 해 봅니다 — 이것이 이번 편의 '색다른 포즈'입니다. 허용 횟수에 가까워지면 "이번이 마지막이에요", 넘으면 "선 넘었다!"며 혼냅니다. 그러면 박사가 포즈 대신 카메라를 옮겨 같은 효과를 냅니다.</p>
<div class="tbl"><table><thead><tr><th>모델</th><th>허용 횟수</th><th>성격</th></tr></thead><tbody><tr><td>하루</td><td>5번</td><td>너그럽다</td></tr><tr><td>모아</td><td>4번</td><td>웃으며 받아 준다</td></tr><tr><td>작화선생</td><td>4번</td><td>그림 쪽 근거를 댄다</td></tr><tr><td>시아</td><td>3번</td><td>칼같다</td></tr></tbody></table></div>
<p class="hint">교훈: 포즈를 비트는 데는 한계가 있고, 그 너머는 카메라를 옮겨 해결한다. 스텝 X2가 슬레이트에 횟수를 셉니다. 부마다 '선 넘었다' 쉬어 가기가 있습니다.</p></div></div></section>
<section id="cast"><div class="wrap"><h2>등장인물</h2><div class="cast-grid">{''.join(f'<div class="who">{face(k, "e01" if k in ("haru","sia","moa") else "e13")}<b>{E(CH[k][0])}</b><span>{E(CH[k][1])}</span></div>' for k in ["fruitfly","doctor","jupanbot","x1","x2","x3","haru","sia","moa","teacher"])}</div>
<p class="hint" style="margin-top:10px">모델은 모두 성인입니다(하루·시아·모아 20대 초반, 작화선생 20대 후반). 교복풍 의상은 유행 패션으로 입을 뿐 학생 설정이 아니며, 요청문에는 성인 나이를 함께 적습니다(9부).</p></div></section>
<section id="source"><div class="wrap"><h2>원리와 출처</h2>
<p>프롬프트 엔지니어링 도서 원고(교열 01판) 가운데 <b>캐릭터 디자인 부분만</b> 가져왔습니다. 중심은 7장 「캐릭터 디자인을 위한 프롬프트」(7.1 기본 프롬프트 구조와 멀티모달·정규화, 7.2 구도와 앵글, 7.3 감정 시트·표정 세기·스틱맨과 동작 라이브러리, 7.4 게임 에셋 사양서와 파일 이름, 7.5 카메라워크와 9가지 샷 타입·시선·조명, 7.6 문서화, 7.7 피팅 모델 템플릿과 QA)이고, 5장·6장의 창업 분석·로고·마스코트·CM 음악·쇼츠 영상 부분은 이번 편의 주제(카메라 앵글)와 맞지 않아 쓰지 않았습니다.</p>
<p>원고의 예제 프롬프트는 부마다 <b>원문 그대로</b> 인용하고, 이 편에서 배운 카메라 값(옆 회전·위아래·거리)과 시선·빛·표정 %를 더한 연구실 버전을 덧붙였습니다. 원고의 외부 게임 캐릭터 예시는 연구실 캐릭터로 바꿨습니다. 카메라 용어는 Mascelli(1965)와 Katz(1991), 원근은 Hecht(2017), 조명은 Brown(2016), 표정의 부위 조합은 Ekman·Friesen(1978), 키 포즈는 Williams(2001)를 참고해 쉽게 풀었습니다.</p>
<p>실험의 마네킹과 카메라는 모두 페이지 안에서 직접 계산해 그립니다. 그림은 모두 {len(PROMPTS)}장(표지 11장은 16비트 RPG 픽셀풍, 본문·피팅·실습·실패 그림은 애니풍)을 Genspark로 만들어 실었습니다. 페이지와 실험은 그림 없이도 모두 동작합니다. 요청과 다르게 나온 그림은 '실제 결과'에 그대로 적었습니다.</p></div></section>
"""
    s += kg_block("index", [P["file"] for P in PARTS] + ["practice/index.html", "index.html"])
    s += footer()
    open(os.path.join(ROOT, "index.html"), "w").write(s)

R6 = lambda name, lab, mn, mx, st, v: f'<label>{lab} <input type="range" name="{name}" min="{mn}" max="{mx}" step="{st}" value="{v}"></label>'
def build_practice():
    pre = "../"
    t = f"{SERIES} 10부 — 실전 연습장"
    d = "촬영 세트장(목표 컷에 카메라 값 맞추기), 샷 감별대(화면 보고 샷 이름 맞히기), 샷 문장 공방(카메라·시선·빛·표정 문장 조립), 진단 데스크(실패 원인 맞히기) 네 곳에서 1~9부를 함께 연습합니다."
    s = head(t, d, "og_10.jpg", "practice/index.html", pre)
    s += nav([("#set", "촬영 세트장"), ("#guess", "샷 감별대"), ("#workshop", "샷 문장 공방"), ("#desk", "진단 데스크"), ("#wrap", "마무리")], pre)
    s += cover("cover_10", "촬영 세트장 · 실전 연습장", [("moa", "e19"), ("doctor", "e16"), ("fruitfly", "e09"), ("jupanbot", "e16")], pre)
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">10부 · 마지막 장</span><h1>실전 연습장</h1>
<p class="lead">네 곳의 촬영 테이블을 직접 운영합니다. <span style="color:var(--green)">초록 조작판</span>은 주어진 목표, <span style="color:var(--blue)">파랑 조작판</span>은 내 결정입니다. 미션은 직접 조작해야 판정됩니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section id="practice"><div class="wrap">
<div class="tabs" role="tablist"><button type="button" data-t="set">촬영 세트장</button><button type="button" data-t="guess">샷 감별대</button><button type="button" data-t="workshop">샷 문장 공방</button><button type="button" data-t="desk">진단 데스크</button></div>
"""
    def sc(id_, title, situ, env, me, missions, back, extra_g1=""):
        ms = "".join(f"<li>{E(m)}</li>" for m in missions)
        bk = " · ".join(f'<a href="{pre}{h}">{E(t_)}</a>' for h, t_ in back)
        return f"""<div class="scene" id="{id_}"><h2>{E(title)}</h2><div class="box"><b>상황</b> — {E(situ)}</div>
<div class="panel"><div class="ph"><b>조작판</b><small>초록 = 목표 · 파랑 = 내 결정</small></div>
<div class="ctrl ctl-env">{env}</div><div class="ctrl ctl-me">{me}</div>
<div class="board" aria-live="polite"></div>
<div class="pair"><div class="g1">{extra_g1}</div><div class="g2"></div></div>
<div class="talk"></div>
<h4>미션</h4><ol class="missions">{ms}</ol></div>
<p class="muted">배운 곳 다시 보기: {bk}</p></div>
"""
    s += sc("set", "촬영 세트장 — 목표 컷에 카메라 값 맞추기", "감독 초파리가 목표 컷을 줍니다. 옆 회전·위아래·거리를 움직여 목표 조건을 모두 맞추세요. 왼쪽은 카메라 화면, 오른쪽은 위에서 본 카메라 위치와 옆에서 본 카메라 높이입니다.",
            '<label>목표 컷 <select name="target"><option value="power">위압감 있는 풀샷(모아)</option><option value="friendly">친근한 3/4 미디엄 샷(하루)</option><option value="profile">옆선이 또렷한 컷(시아)</option><option value="space">공간을 보여 주는 롱샷(작화선생)</option></select></label>',
            R6("yaw", "옆 회전(°)", -180, 180, 5, 0) + R6("pitch", "위아래(°)", -70, 80, 1, 0) + R6("dist", "거리(m)", 0.6, 12, 0.1, 2),
            ["'위압감 있는 풀샷' 맞추기 — 로우 앵글 10~25°, 턱이 무겁지 않게", "'친근한 3/4 미디엄 샷' 맞추기", "목표 네 가지를 모두 한 번씩 맞추기"],
            [("02_yaw.html#s1", "2부 카메라 궤도"), ("03_pitch.html#s2", "3부 로우 앵글"), ("04_shot.html#s1", "4부 담기는 높이"), ("04_shot.html#s3", "4부 풀과 롱")])
    s += sc("guess", "샷 감별대 — 화면 보고 샷 이름 맞히기", "카메라 화면이 무작위로 나옵니다. 샷 이름 하나를 고르세요. 인물의 크기 → 지평선 → 얼굴 방향 → 화면 기울기 순서로 봅니다.",
            '<span class="hint">환경: 아홉 가지 카메라 설정 가운데 무작위로 나옵니다.</span>', '<div class="gopts" style="width:100%"></div>',
            ["3개 연속 맞히기", "샷 여섯 가지 이상 맞히기", "틀리지 않고 5개 맞히기"],
            [("02_yaw.html", "2부 옆으로 돌기"), ("03_pitch.html", "3부 위아래로"), ("04_shot.html", "4부 9가지 샷")])
    s += sc("workshop", "샷 문장 공방 — 카메라·시선·빛·표정 문장 조립", "목표 컷에 맞춰 일곱 조각(옆 회전·위아래·샷·시선·빛·표정·인물과 나이)을 채웁니다. 서로 부딪히는 조각(허용 범위를 넘는 각도, 클로즈업에 강한 조명비, 옷 이름으로 어려 보임, 세기 없는 smile)은 경고가 뜹니다.",
            '<label>목표 컷 <select name="goal"><option value="ad">피팅몰 대표 컷(모아, 교복풍 블레이저)</option><option value="memo">회상하는 컷(시아, 니트)</option></select></label>', '<div class="ow" style="width:100%"></div>',
            ["점검 7 / 7을 경고 없이 채우기", "'피팅몰 대표 컷' 문장 — 3/4·눈높이·카메라를 봄·5500K·미소 10~15%·성인", "'회상하는 컷' 문장 — 비켜 봄·3200K·미디엄·미소 10%·성인"],
            [("01_six_parts.html#s4", "1부 정규화"), ("05_gaze_light.html", "5부 시선과 빛"), ("06_expression.html#s2", "6부 세기 %"), ("09_failure_lab.html#drift", "9부 교복풍과 나이")],
            '<div class="promptbox"><b>조립된 샷 문장</b><pre aria-live="polite"></pre><button type="button" class="btn copy">복사하기</button></div>')
    s += sc("desk", "진단 데스크 — 처음 걸리는 줄 맞히기", "카메라 그림 실패의 증상이 하나씩 들어옵니다. 진단 다섯 줄 가운데 처음 걸리는 줄을 고르세요. ① 카메라 값 → ② 변형 허용 범위 → ③ 시선 → ④ 빛 → ⑤ 고정값.",
            '<span class="hint">환경: 증상은 무작위로 들어옵니다.</span>', '<div style="width:100%"><p class="sym" style="font-weight:600"></p><div class="opts deskopts"></div></div>',
            ["3개 연속 정답", "증상 8종을 모두 한 번 이상 맞히기", "틀리지 않고 5개 맞히기"],
            [("09_failure_lab.html#s1", "9부 진단 순서"), ("09_failure_lab.html#fails", "9부 실패 8종")])
    s += f"""</div></section>
<section id="wrap"><div class="wrap"><h2>마무리 — 네 테이블을 하나로 묶으면</h2>
<div class="box"><p>촬영 세트장에서 맞춘 카메라 값은 샷 문장 공방의 ①~③ 조각이 됩니다. 샷 감별대에서 본 지평선과 인물 크기는 같은 값을 화면에서 읽는 연습입니다. 진단 데스크에서 틀린 원인은 대부분 앞의 세 곳 가운데 하나에서 빠진 조각입니다.</p>
<p><b>실제 그림으로 이어 가기</b> — ① 내 캐릭터의 기준 전신을 먼저 확정합니다(1부). ② 샷 문장 공방에서 컷마다 문장을 조립하고 샷 시트에 한 줄씩 적습니다(8부). ③ 기준 그림을 첨부해 한 컷씩 만들고, 바꿀 것은 'Same image. Change only: …'로 하나씩 바꿉니다. ④ 나온 그림을 진단 다섯 줄로 점검합니다(9부). ⑤ 요청이 선을 넘으면 포즈 대신 카메라를 옮깁니다.</p>
<p class="hint">주의할 점: 이 연습장의 기준값(허용 범위, 판정 방식)은 원리를 보이기 위한 예시입니다. 실제 도구와 그림체마다 다릅니다.</p></div>
<div class="next"><a href="{pre}09_failure_lab.html">← 9부 실패 사례 실험실</a><a href="{pre}index.html">목차로 →</a></div></div></section>
"""
    s += kg_block("practice_index", ["practice/index.html"])
    s += footer(pre)
    open(os.path.join(ROOT, "practice", "index.html"), "w").write(s)

if __name__ == "__main__":
    JS = ["js_base.js", "js_practice_util.js", "js_tools.js", "js_body.js", "js_cam.js", "js_panels15.js", "js_practice15.js", "js_tail.js"]
    os.makedirs(os.path.join(ROOT, "practice"), exist_ok=True)
    open(os.path.join(ROOT, "assets", "panels.js"), "w").write("".join(open(os.path.join(ROOT, "build", f)).read() for f in JS))
    build_index()
    for P in PARTS:
        build_part(P)
    build_practice()
    import add_dolls; add_dolls.run()  # 인형으로 직접 돌려 보기
    print("built", len(PARTS) + 2, "pages")
