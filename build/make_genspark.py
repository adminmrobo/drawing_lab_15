# -*- coding: utf-8 -*-
"""Genspark 작업 꾸러미 — 15 카메라 앵글 편. python3 build/make_genspark.py [참고그림폴더] [출력폴더]
prompts/의 파일 하나 = Genspark 대화 하나. 그림마다 프롬프트 '전체'를 붙여 넣도록, 이어 만드는 그림도 전체 문장으로 풀어 쓴다.
참고 그림 폴더(ref_XX.jpg)를 주면 피팅 컨버팅 대화에 함께 담는다(저장소에는 넣지 않는다)."""
import os, sys, csv, io, zipfile
sys.path.insert(0, os.path.dirname(__file__))
from make_requests import PROMPTS, CONVS, WHO_OF, GS_FULL, CH, OUT, ANI, END, FIT, attach_of
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REFS_LAB = os.path.join(ROOT, "assets", "refs")
SIZE = {"16:9": "가로 1200×675", "2:3": "세로 600×900", "1:1": "정사각 900×900"}

def full_prompt(key, first):
    """이어 만드는 짧은 문장(Same image …)을 전체 문장으로 푼다."""
    if key in GS_FULL:
        return GS_FULL[key]
    p = PROMPTS[key][4]
    if first or not (p.startswith("Same") or p.startswith("New image")):
        return p
    chars = WHO_OF[key]
    who = "; ".join(CH[c] + (", usually wearing " + OUT[c] if c in OUT else "") for c in chars)
    head = "Illustration, wide 16:9." if any(k in key for k in ("haru9", "smile", "mascot", "cross")) else "Illustration, vertical 2:3."
    return (f"{head}\n{ANI}\nBase image: the previous image in this conversation (or the attached image named in the file header). "
            f"Keep the same character(s), outfit, camera, framing and light unless the instruction below changes them.\nInstruction: {p}\nCharacter(s) for reference: {who}.\n{END}")

def ratio_of(text):
    t = text.split("\n")[0]
    return "16:9" if "16:9" in t else "1:1" if "1:1" in t else "2:3"

def order():
    groups = [("cover", "표지"), ("book_haru", "원고 예제"), ("cmp_", "비교 세트"), ("mascot", "마스코트"), ("fit_", "피팅 컨버팅"), ("fail_", "실패와 고친"), ("make_", "직접 만들기 B"), ("cross_", "선 넘었다")]
    out = []
    for pre, lab in groups:
        cs = [c for c in CONVS if c.startswith(pre)]
        if pre == "fit_":
            part = {f"fit_{f['no']}": f["part"] for f in FIT}
            cs.sort(key=lambda c: (part[c], c))
        else:
            cs.sort()
        out += [(c, lab) for c in cs if c not in [x for x, _ in out]]
    return out

def build(ref_dir=None, out_dir=None, public=False):
    out_dir = out_dir or os.path.join(ROOT, "docs")
    seq = order()
    if public:
        seq = [(c, l) for c, l in seq if not c.startswith("fit_") or c.startswith("fit_t")]
    name = "구조먼저그리기연구실_15_카메라앵글편_Genspark작업_" + ("공개판" if public else "전체") + f"_{sum(len(CONVS[c]['keys']) for c, _ in seq)}장.zip"
    zpath = os.path.join(out_dir, name)
    rows, need = [], set()
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        for i, (c, lab) in enumerate(seq, 1):
            info = CONVS[c]; fname = f"P{i:03d}_{c}.md"
            att = ["refs/" + r for r in info["refs"]] + [("refs/" if e.startswith("ref_") else "(먼저 만든 그림) ") + e for e in info["extra"]]
            L = [f"# {fname[:-3]} — Genspark 대화 하나 ({lab}, {len(info['keys'])}장)", f"첨부할 그림: {', '.join(att) or '(없음)'}",
                 "요령: 새 대화를 열고 첨부한 뒤, 아래 그림을 위에서부터 차례로 만듭니다. 그림마다 프롬프트 **전체**를 붙여 넣습니다. 같은 대화에서 이어 만들어야 같은 인물·같은 카메라가 유지됩니다.", ""]
            if c.startswith("fit_") and not c.startswith("fit_t"):
                L.insert(2, "참고 그림(ref_XX.jpg)은 카메라 각도·구도·포즈·빛만 따라 하게 하는 그림입니다. 원작 인물의 얼굴·머리·의상·글자는 따라 그리지 않게 프롬프트에 적혀 있습니다. 노출이 보이면 다시 만드세요.")
            if c.startswith("fail_"):
                L.insert(2, "실패 그림(fail…)은 일부러 틀린 그림입니다. 도구가 고쳐 그려 실패가 나오지 않아도 그대로 받아 두세요. 고친 그림(fix…)은 같은 대화에서 바로 이어 만듭니다.")
            for j, k in enumerate(info["keys"]):
                pr = full_prompt(k, j == 0)
                v = PROMPTS[k]
                sz = "가로 1600×900(표지)" if k.startswith("cover") else SIZE[ratio_of(pr)]
                L += [f"## {j+1}. {v[0]}", f"- 쓰는 곳: {v[1]} · {v[2]}", f"- 그림 설명: {v[3]}", f"- 크기: {sz}", "", "```", pr, "```", ""]
                rows.append([v[0], v[1], v[2], v[5], fname[:-3], sz, v[3]])
            z.writestr(f"prompts/{fname}", "\n".join(L))
            need.update(info["refs"]); need.update(e for e in info["extra"] if e.startswith("ref_"))
        for r in sorted(need):
            src = os.path.join(ref_dir, r) if (r.startswith("ref_") and r.endswith(".jpg") and ref_dir) else os.path.join(REFS_LAB, r)
            if os.path.exists(src):
                z.write(src, f"refs/{r}")
        buf = io.StringIO(); w = csv.writer(buf); w.writerow(["저장 이름", "페이지", "쓰는 곳", "화풍", "요청문 파일", "크기", "그림 설명"]); w.writerows(rows)
        z.writestr("checklist.csv", "﻿" + buf.getvalue())
        n = len(rows)
        z.writestr("README.md", f"""# 구조 먼저 그리기 연구실 15 · 카메라 앵글 편 — Genspark 꾸러미 {n}장

- `prompts/` 의 파일 하나 = Genspark 대화 하나. 모두 {len(seq)}개 대화입니다. 파일 이름의 번호(P001…) 순서대로 만들면 앞 그림이 필요한 대화(직접 만들기 B)도 막히지 않습니다.
- 파일 맨 위의 '첨부할 그림'을 올리고, 그림마다 프롬프트 **전체**를 붙여 넣습니다. 이어 만드는 그림(컷2·비교 세트·고친 그림)도 전체 문장으로 풀어 두었습니다. 같은 대화 안에서 이어 만드세요.
- '(먼저 만든 그림) ○○.webp'라고 적힌 첨부는 앞 대화에서 만든 그림입니다. 그 그림을 첨부하고 시작합니다.
- 피팅 컨버팅(fit_…)의 참고 그림 `refs/ref_XX.jpg`는 카메라·포즈·빛만 따라 하게 하는 구도 참고입니다. 원작 인물을 닮게 나오거나 노출이 보이면 새 대화에서 다시 만드세요. 이 참고 그림은 공개 저장소에 넣지 않습니다.
- 크레딧: Plus·Pro의 기본(크레딧 없음) 모델과 기본 화질로 만듭니다. Extra High·Max·4K·프리미엄 모델은 크레딧이 들므로 고르지 않습니다. 보내기 전 입력창의 Credits 표시가 0인지 확인하세요. 크레딧 없이 만드는 장수에는 5시간 한도가 있으니, 한도에 걸리면 쉬었다가 이어서 만드세요.
- 받은 그림은 `checklist.csv`의 '저장 이름' 그대로(WebP 또는 PNG) 보내 주세요. 크기는 '크기' 열(가로 1200×675, 세로 600×900, 정사각 900×900)로 맞춰 넣습니다. 대화 몇 개씩 묶어 zip으로 보내 주셔도 됩니다.
- 수위: 공통 수위 기준(19세 성인물 미만). 모델은 모두 성인(하루·시아·모아 20대 초반, 작화선생 20대 후반). 교복풍 의상은 성인 패션으로, 학교 배경 없이. 선 넘은 포즈는 그리지 않고 말리는 순간만.
""")
    return zpath, n, len(seq)

if __name__ == "__main__":
    ref = sys.argv[1] if len(sys.argv) > 1 else None
    out = sys.argv[2] if len(sys.argv) > 2 else None
    print(build(ref, out, public=ref is None))
