# -*- coding: utf-8 -*-
"""'선 넘었다' 코너 그림 요청 꾸러미(Genspark용). 부마다 대화 하나 = 요청문 하나.
python3 build/make_cross_requests.py [출력 폴더]"""
import os, sys, csv, zipfile
sys.path.insert(0, os.path.dirname(__file__))
from make_requests import CH as CHE, OUT, ANI, END, V23
from cross_shots import SHOTS, CROSS9
import content_a, content_b, content_c

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REFS = os.path.join(ROOT, "assets", "refs")
NAME = {"haru": "하루", "sia": "시아", "moa": "모아", "teacher": "작화선생"}
# 기준 그림(ref_teacher_sheet.png)대로 연필은 왼쪽 귀
CHN = dict(CHE, teacher=CHE["teacher"].replace("RIGHT ear (viewer's left side)", "LEFT ear (viewer's right side)"))
BG = "Background: bright white photo studio, soft even daylight, clean floor. Fitting-model photo shoot."

def crosses():
    out = {}
    for m in (content_a, content_b, content_c):
        for n in dir(m):
            P = getattr(m, n)
            if isinstance(P, dict) and P.get("cross"):
                out[P["no"]] = P["cross"]
    out.setdefault(9, CROSS9)
    return out

def refs_of(no, model):
    r = ["ref_teacher_sheet.png"] if model == "teacher" else [f"{model}_anime_base.png", f"{model}_sheet.png"]
    if no == 4:
        r.append("sia_anime_base.png")
    return r

def prompt(model, scene, extra=""):
    return (f"{V23}\n{ANI}\nCharacter: {CHN[model]}. Outfit: {OUT[model]}.\n{scene}{extra}\n{BG}\n{END}")

def items():
    rows = []
    for no, c in sorted(crosses().items()):
        ok, ng, pen, fix = SHOTS[no]
        m = c["model"]
        assert len(ok) == len(c["reqs"]), no
        for i, (en, ko) in enumerate(zip(ok, c["reqs"]), 1):
            sc = f"Pose: {en}. Camera: eye level, full shot unless the pose needs otherwise."
            if i > 1:
                sc += " Same character, same outfit and same studio as the previous image in this conversation."
            rows.append((no, f"cr{no:02d}_{i}", f"OK 컷 {i} — {ko}", prompt(m, sc)))
        rows.append((no, f"cr{no:02d}_ng", f"NG 컷 — {c['line']} (빨간펜: {' / '.join(pen)})",
                     prompt(m, ng + " Same character and outfit as before.", "\nThis is an intentional failure example for a lesson; no red marks or text in the image (marks are added later on the web page).")))
        rows.append((no, f"cr{no:02d}_fix", f"고친 컷 — {c['fix']}", prompt(m, fix + " Same character and outfit as before.")))
    return rows

def write(out_dir):
    os.makedirs(out_dir, exist_ok=True)
    rows, cs = items(), crosses()
    ck = [("file", "page", "part", "alt", "size", "conversation", "attach")]
    zp = os.path.join(out_dir, "구조먼저그리기연구실_15_카메라앵글편_Genspark작업_선넘었다_55장.zip")
    with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
        for no in sorted(cs):
            c = cs[no]; m = c["model"]; rf = refs_of(no, m)
            conv = f"C{no:02d}_cross_{no}부"
            md = [f"# {conv} — {no}부 선 넘었다 · {NAME[m]}",
                  f"새 대화를 열고 첨부: {', '.join(rf)}", "그림마다 아래 프롬프트를 차례로 넣고, 결과를 '파일 이름' 그대로 저장합니다. 크기 600×900 WebP.", ""]
            for n2, key, alt, p in (r for r in rows if r[0] == no):
                md += [f"## {key}.webp", f"- 내용: {alt}", "```", p, "```", ""]
                ck.append((key + ".webp", f"{no:02d}부", f"{no}부 선 넘었다", alt, "600x900", conv, ", ".join(rf)))
            z.writestr(f"requests/{conv}.md", "\n".join(md))
        allref = sorted({r for no in cs for r in refs_of(no, cs[no]["model"])})
        for r in allref:
            z.write(os.path.join(REFS, r), f"refs/{r}")
        buf = "\n".join(",".join('"' + x.replace('"', '""') + '"' for x in row) for row in ck)
        z.writestr("checklist.csv", "﻿" + buf)
        z.writestr("README.txt", "requests/ 의 요청문마다 Genspark 새 대화를 하나씩 엽니다(부마다 1개, 모두 9개).\n"
                   "첨부는 refs/ 폴더의 그림입니다. 결과는 checklist.csv의 파일 이름 그대로(600×900 WebP) 돌려주세요.\n"
                   "NG 컷은 일부러 틀린 그림입니다. 도구가 바르게 고쳐 그리면 다시 만들지 말고 그대로 두세요.\n"
                   "NG 컷의 빨간펜 표시는 페이지가 그림 위에 따로 그립니다. 그림 안에는 글자를 넣지 않습니다.\n")
    with open(os.path.join(ROOT, "docs", "cross_checklist.csv"), "w", encoding="utf-8-sig", newline="") as f:
        csv.writer(f).writerows(ck)
    return zp, len(rows)

if __name__ == "__main__":
    print(write(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "docs")))
