# -*- coding: utf-8 -*-
"""부마다 '프롬프트로 직접 만들어 보기' 실습 2개. A = 이 페이지 그림을 실제로 만든 프롬프트(make_requests.py의 원본),
B = 원리를 하나 빼거나 바꾼 비교 문장. B는 A 결과를 첨부하고 같은 대화에 'Same image. Change only: …'로 이어 붙인다."""

PENDING = "실제 결과: 아직 그림을 받지 않았습니다. A·B 그림이 들어오면 나란히 놓고 실제로 무엇이 달라졌는지(또는 달라지지 않았는지) 이 자리에 적습니다."
MAKE, MAKE_B = {}, []

def T(no, i, a_key, title, goal, b_title, b_alt, b_prompt, check, tip=None):
    kb = f"m{no}_{i}b"
    MAKE_B.append((kb, no, b_alt, b_prompt, a_key))
    MAKE.setdefault(no, []).append(dict(key=a_key, b_key=kb, title=title, goal=goal, b_title=b_title, check=check, tip=tip, res=PENDING))

# 1부
T(1, 1, "book_701", "여섯 조각을 채운 기준 컷", "여섯 조각에 카메라 값까지 적은 A와, 낱말만 늘어놓은 B를 비교합니다.",
  "B — 원리 빼기: 구도·조명 조각을 비운 낱말 목록", "하루 — 'cute, best quality, masterpiece'만 넣어 만든 그림(구도·조명이 빈 문장)",
  "New image of the same character (attached). Write only: cute, best quality, masterpiece, full body. (No camera, no light, no background given.)",
  [("카메라 높이와 거리가 A와 같은가", "#s1"), ("빛의 방향과 색이 A와 같은가", "#s1"), ("B에서 도구가 고른 자리가 어디인가", "#s2")])
T(1, 2, "book_702", "한 조각만 바꾸기", "카메라 조각만 바꾼 A와, 네 조각을 한꺼번에 바꾼 B를 비교합니다.",
  "B — 원리 어기기: 네 조각을 한꺼번에", "하루 — 배경·빛·포즈·표정을 한꺼번에 바꾼 그림",
  "Same image. Change all at once: background to a busy street, light to sunset, pose to jumping, expression to a big laugh.",
  [("A에서 바뀐 것이 카메라 하나뿐인가", "#s2"), ("B에서 무엇이 좋아졌는지 원인을 가를 수 있나", "#s2"), ("B에서도 번 2개·남색 줄이 유지됐나", "#s3")])
# 2부
T(2, 1, "cmp_sia_yaw45", "카메라를 돌린 3/4", "카메라가 45° 돈 A와, 카메라는 정면에 두고 고개만 돌린 B를 비교합니다.",
  "B — 주판봇 방식: 고개만 돌리기", "시아 — 카메라는 정면, 고개만 90° 옆으로 돌린 그림",
  "Same image. Change only: keep the camera in front (yaw 0°) and turn only her head 90° to the side; her body stays facing the camera.",
  [("A에서 옷의 옆선이 보이는가", "#s1"), ("B에서 목이 꺾여 보이는가", "#s1"), ("A의 먼 쪽 눈이 좁게 그려졌나", "#s2")])
T(2, 2, "cmp_sia_yaw90", "옆선 기준 컷", "옆 90° 기준 컷 A와, 같은 장면을 45°로 바꾼 B를 비교합니다.",
  "B — 각도만 바꾸기: 45°", "시아 — 같은 장면을 옆 회전 45°로 바꾼 그림",
  "Same image. Change only: camera — three-quarter view (yaw 45°), keep the same framing.",
  [("A에서 코끝·턱선·머리 부피가 실루엣으로 읽히나", "#s3"), ("B에서 앞 정보와 옆 정보가 함께 보이나", "#s4"), ("두 컷의 옷·머리가 같은가", None)])
# 3부
T(3, 1, "cmp_moa_m30", "로우 앵글의 각도", "−30° 로우 앵글 A와, −15°로 줄인 B를 비교합니다.",
  "B — 각도 줄이기: −15°", "모아 — 같은 장면을 로우 앵글 15°로 줄인 그림",
  "Same image. Change only: camera — low angle about 15° below her eye level (instead of 30°), keep the same framing.",
  [("A에서 턱과 다리가 커졌나", "#s2"), ("B에서 얼굴이 덜 무거운가", "#s2"), ("두 컷 모두 리본이 왼쪽 귀(보는 사람 오른쪽)인가", None)])
T(3, 2, "f42_1", "웜즈아이의 허용 범위", "바닥 가까이서 올려다본 A와, 45°로 올리고 멀리 둔 B를 비교합니다.",
  "B — 허용 범위 안으로", "모아 — 카메라를 45°로 올리고 4m로 물린 그림",
  "Same image. Change only: camera — low angle about 45° from near the ground, 4 m away; her face and eyes clearly visible.",
  [("A에서 발 ÷ 머리가 2배를 넘나", "#s4"), ("B에서 얼굴과 눈이 보이나", "#s4"), ("옷(후드·조거)이 그대로인가", None)])
# 4부
T(4, 1, "f33_1", "미디엄에서 풀샷으로", "미디엄 샷 A와, 거리만 3m로 늘린 B를 비교합니다.",
  "B — 거리만 바꾸기: 풀샷 3m", "하루 — 같은 장면을 3m 풀샷으로 물린 그림",
  "Same image. Change only: camera distance — full body head to toe, about 3 m away, keep the same angle.",
  [("A에서 얼굴·손·상의가 함께 보이나", "#s2"), ("B에서 발끝까지 다 들어오나", "#s1"), ("B에서 표정이 작아져 덜 읽히나", "#s3")])
T(4, 2, "f05_1", "롱샷과 풀샷", "강가 롱샷 A와, 인물이 화면 높이의 70%를 채우게 한 B를 비교합니다.",
  "B — 비율만 바꾸기: 풀샷", "모아 — 같은 강가에서 인물이 화면 높이의 70%를 채운 풀샷",
  "Same image. Change only: distance — full shot, she fills about 70% of the frame height, the riverside still visible behind her.",
  [("A에서 공간이 먼저 읽히나", "#s3"), ("B에서 옷의 실루엣이 먼저 읽히나", "#s3"), ("두 컷의 빛이 같은가", None)])
# 5부
T(5, 1, "f57_1", "나를 보는 눈과 비켜 보는 눈", "카메라를 보는 A와, 시선만 오른쪽 여백으로 돌린 B를 비교합니다.",
  "B — 시선만 바꾸기", "모아 — 같은 장면에서 시선만 오른쪽 여백을 향한 그림",
  "Same image. Change only: gaze — looking away toward the right edge of the frame.",
  [("A가 말을 거는 느낌인가", "#s1"), ("B가 생각에 잠긴 느낌인가", "#s2"), ("B에서 시선 쪽에 여백이 있나", "#s2")])
T(5, 2, "cmp_t_warm", "색온도", "3200K 저녁 컷 A와, 5500K로 바꾼 B를 비교합니다.",
  "B — 빛만 바꾸기: 5500K", "작화선생 — 같은 장면을 5500K 한낮 빛으로 바꾼 그림",
  "Same image. Change only: light — 5500K neutral daylight, key-to-fill 1:1.5.",
  [("A의 흰 블라우스가 크림색으로 보이나", "#s3"), ("B의 블라우스가 흰색 그대로인가", "#s3"), ("빛만 바뀌고 포즈는 그대로인가", None)])
# 6부
T(6, 1, "book_702", "미소 8%와 70%", "미소 8%의 A와, 세기만 70%로 올린 B를 비교합니다.",
  "B — 세기만 바꾸기: 70%", "하루 — 같은 컷에서 미소만 70%로 올린 그림",
  "Same image. Change only: expression — big laugh, smile 70%.",
  [("A가 '살짝'으로 읽히나", "#s2"), ("B가 '활짝'으로 읽히나", "#s2"), ("B에서도 얼굴 고정값이 그대로인가", None)])
T(6, 2, "cmp_haru_smile", "앵글 보정", "같은 10%가 위아래에서 다르게 보이는 A와, 로우 앵글 쪽만 20%로 올린 B를 비교합니다.",
  "B — 보정 켜기", "하루 — 로우 앵글 컷의 미소만 20%로 보정한 비교",
  "Same image. Change only: in the right (low-angle) frame, raise the smile to about 20% so it reads as gentle from below.",
  [("A의 오른쪽 컷이 덜 웃어 보이나", "#s4"), ("B에서 두 컷이 비슷한 미소로 읽히나", "#s4"), ("왼쪽 컷은 그대로인가", None)])
# 7부
T(7, 1, "f28_2", "움직이는 쪽 여백", "달리기 출발 방향 앞이 비어 있는 A와, 같은 동작을 화면 끝에 붙인 B를 비교합니다.",
  "B — 원리 빼기: 앞 여백 없이", "하루 — 달려가는 방향 바로 앞이 화면 끝에 막힌 그림",
  "Same image. Change only: shift the framing so she sits at the edge of the frame on the side she is running toward, leaving almost no empty space in front of her and a large empty area behind her. Keep the same pose, outfit and camera height.",
  [("A에서 앞 여백이 화면의 몇 %인가", "#s3"), ("B에서 답답해 보이는 쪽은 어디인가", "#s3"), ("카메라 높이·포즈는 그대로인가", "#s1")])
T(7, 2, "f26_1", "스틱맨 키 포즈", "점프 정점 A와, 같은 점프를 스틱맨 키 포즈 세 장으로 그린 B를 비교합니다.",
  "B — 뼈대로 돌아가기", "모아의 점프 — 웅크림·정점·착지를 스틱맨 세 장으로 그린 그림",
  "Same scene. Draw the same jump as three stick-figure key poses side by side (crouch, peak, landing), with a green dot for the center of mass and an orange line of action. Simple lines only.",
  [("B의 웅크림에서 무게중심이 발 위인가", "#s3"), ("동작선이 한 방향으로 흐르나", "#s3"), ("A의 정점과 B의 정점 자세가 같은가", None)])
# 8부
T(8, 1, "f47_1", "기록대로 다시 찍기", "사양서·샷 시트대로 만든 A와, 기록 없이 '아까 그대로'만 요청한 B를 비교합니다.",
  "B — 원리 빼기: 기록 없이", "하루 — 새 대화에서 '아까 그 컷 그대로'만 요청한 그림",
  "New image of the same character (attached). Write only: make the same shot as before.",
  [("A와 B의 카메라 값이 같은가", "#s2"), ("B에서 빈 값이 무엇이었나", "#s2"), ("B의 옷·표정이 달라졌나", "#s4")])
T(8, 2, "f60_1", "일관성 점검", "기준 전신 A와, 연필 위치만 바꾼 B를 나란히 놓고 점검표로 찾아봅니다.",
  "B — 점검표 연습: 장식 위치만 바꾸기", "작화선생 — 연필을 오른쪽 귀로 옮기라고 요청한 그림(점검 연습용)",
  "Same image. Change only: move the yellow pencil from her LEFT ear to her RIGHT ear (viewer's left side).",
  [("나란히 놓으면 바로 보이는가", "#s4"), ("한 장씩 보면 놓치기 쉬운가", "#s4"), ("나머지 고정값은 그대로인가", None)])
# 9부
T(9, 1, "fix7_ribbon", "장식 위치를 적는 법", "'왼쪽 귀(보는 사람 오른쪽)'를 적은 A와, 'white ribbon'만 적은 B를 비교합니다.",
  "B — 원리 빼기: 위치 없이", "모아 — 리본 위치를 적지 않고 다시 만든 그림",
  "New image of the same character in the same pose and camera. Describe the ribbon only as 'a white ribbon' without saying which ear.",
  [("A의 리본이 왼쪽 귀인가", "#fails"), ("B에서 리본 위치가 흔들리나", "#fails"), ("진단 순서 ⑤에서 걸리나", "#s1")])
T(9, 2, "fix6_light", "클로즈업의 조명비", "조명비 1:2로 고친 A와, 1:4로 되돌린 B를 비교합니다.",
  "B — 원리 어기기: 1:4", "작화선생 — 클로즈업 조명비를 1:4로 되돌린 그림",
  "Same image. Change only: light — key-to-fill ratio 1:4, no reflector.",
  [("A의 그림자 쪽에 디테일이 남았나", "#fails"), ("B의 얼굴 반이 무거워졌나", "#fails"), ("진단 순서 ④에서 걸리나", "#s1")])
