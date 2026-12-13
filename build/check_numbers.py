# -*- coding: utf-8 -*-
"""본문에 쓴 숫자 예시를 다시 계산해 맞는지 확인한다. python3 build/check_numbers.py
(마네킹 실험의 측정값 — 턱 ÷ 이마, 발 ÷ 머리, 화면 속 등신 — 은 check_pages 단계에서 실험 패널의 읽은 값으로 확인했다.)"""
import math
ok = True
def chk(name, got, want, tol=0.006):
    global ok
    good = abs(got - want) <= tol
    ok &= good
    print(("OK " if good else "XX ") + name, round(got, 4), "기대", want)
t = lambda d, f=35: 2 * d * math.tan(math.radians(f / 2))
# 1부 멀티모달 p^n
chk("0.8^2", 0.8 ** 2, 0.64); chk("0.8^6", 0.8 ** 6, 0.26); chk("0.95^6", 0.95 ** 6, 0.74, 0.007)
# 2부 cos·sin
chk("cos30", math.cos(math.radians(30)), 0.87, 0.005); chk("cos45", math.cos(math.radians(45)), 0.71, 0.005); chk("cos60", math.cos(math.radians(60)), 0.5)
chk("12×cos30", 12 * math.cos(math.radians(30)), 10.4, 0.01); chk("12×cos45", 12 * math.cos(math.radians(45)), 8.5, 0.02); chk("12×cos60", 12 * 0.5, 6)
chk("cos45+sin45", 2 * math.cos(math.radians(45)), 1.41, 0.005)
# 3부 1/거리
chk("1.25/1.0", 1.25 / 1.0, 1.25); chk("2.1/2.0", 2.1 / 2.0, 1.05); chk("0.8/0.5", 0.8 / 0.5, 1.6)
# 4부 담기는 높이
chk("tan17.5", math.tan(math.radians(17.5)), 0.315, 0.001); chk("1m", t(1), 0.63); chk("2m", t(2), 1.26); chk("4m", t(4), 2.52); chk("3m", t(3), 1.89)
chk("1.5m", t(1.5), 0.95); chk("전신 거리", 1.62 / (2 * math.tan(math.radians(17.5))), 2.57); chk("1.62÷0.63", 1.62 / 0.63, 2.57, 0.01)
chk("4m 비율", 1.62 / t(4), 0.64); chk("7m 비율", 1.62 / t(7), 0.37)
# 5부 직접성·여백·조명비
chk("cos60 직접성", math.cos(math.radians(60)), 0.5); chk("여백 1/3", 1 - 1 / 3, 0.67, 0.004)
chk("log2 2", math.log2(2), 1); chk("log2 4", math.log2(4), 2); chk("log2 1.5", math.log2(1.5), 0.58, 0.006)
# 6부 표정
chk("미소10", 10 * 0.1, 1); chk("미소30", 10 * 0.3, 3); chk("미소70", 10 * 0.7, 7)
chk("−30° 10% 보임", 10 + 0.3 * (-30), 1); chk("−30° 보정 19%", 19 + 0.3 * (-30), 10)
# 7부 프레임
chk("2×12", 2 * 12, 24); chk("24−3", 24 - 3, 21); chk("1×12−3", 12 - 3, 9); chk("2×24−3", 48 - 3, 45); chk("3×12", 3 * 12, 36)
# 9부 성인으로 읽힘
sc = lambda school, pitch, age, bg: max(0, min(1, 0.8 - (0.35 if school else 0.15 * (pitch > 30)) - 0.006 * pitch + (0.3 if age else 0) + (0.1 if bg else 0)))
chk("school 40°", sc(True, 40, False, False), 0.21)
print("숫자 검산 통과" if ok else "숫자 검산 실패")
