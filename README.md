**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 구조 먼저 그리기 연구실 15 · 카메라 앵글 편

**캐릭터는 그대로, 카메라만 옮긴다.** 연구실이 하루 동안 피팅몰 촬영 스튜디오가 됩니다. 감독 초파리, 촬영기사 박사·주판봇, 스텝 X1(빛)·X2(기록)·X3(연속성), 피팅 모델 하루·시아·모아·작화선생. 카메라 위치를 옆 회전·위아래·거리 세 숫자로 적고, 9가지 샷·시선·빛·표정 세기를 함께 설계하고, 움직이는 컷, 샷 시트와 사양서까지 정리하는 연구실 해설입니다. 감독과 촬영기사가 가끔 과격한 포즈를 요청하면 모델들은 3~5번까지 받아 주고, 넘으면 "선 넘었다"고 혼냅니다.

- 사이트: https://adminmrobo.github.io/drawing_lab_15/
- 글 · 안상선 ((주)M-Robo 대표) · [저자 소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_15/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_15/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_15/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_15/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_15/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_15/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_15/index.vi.html) |
<!-- /i18n:langtable -->

## 구성

| 관 | 부 | 파일 | 모델 | 단계 |
|---|---|---|---|---|
| 1관 카메라 앞에 서기 | 1부 프롬프트 여섯 조각 | `01_six_parts.html` | 하루 | 여섯 요소 · 한 조각만 · 멀티모달 · 정규화 |
| | 2부 옆으로 돌기 | `02_yaw.html` | 시아 | 카메라 궤도 · 보이는 폭 cos · 옆선 · 3/4 |
| | 3부 위아래로 | `03_pitch.html` | 모아 | 눈높이 · 로우 · 하이 · 웜즈아이 허용 범위 |
| 2관 거리와 시선 | 4부 거리: 9가지 샷 | `04_shot.html` | 하루 | 담기는 높이 · 미디엄 · 풀과 롱 · 오버더숄더와 더치 |
| | 5부 시선과 빛 | `05_gaze_light.html` | 작화선생·시아 | 나를 보는 눈 · 비켜 보는 눈 · 색온도 · 조명비 |
| | 6부 표정 세기 × 앵글 | `06_expression.html` | 하루·시아·모아 | 감정 시트 · 세기 % · 조합 · 앵글 보정 |
| 3관 시트로 남기기 | 7부 움직임을 찍는 카메라 | `07_motion.html` | 작화선생 + 모델 셋 | 키 포즈 · 카메라 자리 · 앞 여백 · 동작 기록 |
| | 8부 샷 시트와 사양서 | `08_shot_sheet.html` | 모델 넷 | JSON 사양서 · 샷 시트 · 파일 이름 · 일관성 |
| | 9부 실패 사례 실험실 | `09_failure_lab.html` | 전원 | 진단 다섯 줄 · 실패 8종 · 교복풍과 나이 |
| | 10부 실전 연습장 | `practice/index.html` | 전원 | 촬영 세트장 · 샷 감별대 · 샷 문장 공방 · 진단 데스크 |

부마다 원고 예제와 연구실 버전, 피팅 촬영 갤러리, '선 넘었다' 쉬어 가기, 프롬프트로 직접 만들어 보기 2개가 있습니다.

## 원리와 출처

프롬프트 엔지니어링 도서 원고(교열 01판) 가운데 캐릭터 디자인 부분만 가져왔습니다 — 7장(7.1~7.7)의 캐릭터 부분. 마스코트 기획(7.3.3)은 카메라 앵글 주제와 맞지 않아 쓰지 않았습니다. 예제 프롬프트는 원문 그대로 인용하고 연구실 버전을 덧붙였습니다. 5장·6장의 창업 분석·로고·마스코트·음악·영상 부분은 쓰지 않았습니다. 수식 모형과 숫자는 모두 설명용 예시값입니다.

피팅 컷은 참고 그림 61장의 카메라 값·포즈·빛만 가져와 연구실 모델로 바꾼 것입니다(참고 그림 자체는 저장소에 넣지 않음). 피팅몰 의상은 10대~40대 타깃 라인으로 나눴고, 입는 모델은 모두 성인입니다(하루·시아·모아 20대 초반, 작화선생 20대 후반). 교복풍 의상은 유행 패션으로 다루며 요청문에 성인 나이를 함께 적습니다. 그림 수위는 프로젝트 공통 수위 기준(19세 성인물 미만)을 따르고, 노출이 심한 참고 그림은 의상을 고쳐 썼습니다.

- 인형으로 직접 돌려 보기: 1~8부 끝에 그 부의 표정이나 자세를 한 일곱 인형을 두고 [캐릭터 엔진](https://adminmrobo.github.io/drawing_lab_engine_part01/)의 같은 장면으로 연결합니다(한국어판과 여섯 외국어판). 자료 `build/dolls.json`, 그림 `assets/dolls/`, 넣는 코드 `build/add_dolls.py`

## 빌드와 점검

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip, checklist.csv) — 참고 그림 폴더를 주면 컨버팅 꾸러미도
python3 build/make_genspark.py    # Genspark 작업 꾸러미(대화별 전체 프롬프트) — 참고 그림 폴더를 주면 컨버팅 포함 전체판
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

그림은 `assets/img/{키}.webp`에 넣고 다시 빌드하면 '그림 준비 중' 자리가 그림으로 바뀝니다. 그림 목록은 `checklist.csv`, 요청문은 `docs/image_requests/`.

캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다.

---

<a id="en"></a>

# Structure-first drawing lab 15 · camera angle edition

**Same character, only the camera moves.** The lab becomes a fitting-mall photo studio for a day. Director Fruit Fly; cinematographers Doctor and AbaBot; Steps X1 (light), X2 (logging), and X3 (continuity); fitting models Haru, Sia, Moa, and Artist Teacher. This lab guide records camera positions with three numbers (yaw, pitch, distance), designs the nine shots along with gaze, light, and expression intensity, and goes on to moving shots, shot sheets, and spec documents. When the director and cinematographers occasionally request extreme poses, the models accept up to 3–5 requests and scold you with "line crossed" when you go over.

- Site: https://adminmrobo.github.io/drawing_lab_15/index.en.html
- By Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Languages

This series is available in the Korean original and six translated editions.

- How to choose: Pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto switch: On your first visit to the Korean page, if your browser language is supported, you are moved to that language's edition. Opening a translated address loads it as-is.
- Append `?lang=en` (or another code) to the address to open that language directly.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Languages | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/drawing_lab_15/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/drawing_lab_15/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/drawing_lab_15/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/drawing_lab_15/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/drawing_lab_15/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/drawing_lab_15/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/drawing_lab_15/index.vi.html) |
<!-- /i18n:langtable -->

## Structure

| Section | Part | Files | Model | Step |
|---|---|---|---|---|
| Section 1 Standing in front of the camera | Part 1 Six parts of a prompt | `01_six_parts.html` | Haru | Six elements · one piece at a time · multimodal · regularization |
| | Part 2 Turning sideways | `02_yaw.html` | Sia | Camera orbit · visible width cos · profile line · 3/4 |
| | Part 3 Up and down | `03_pitch.html` | Moa | Eye level · low angle · high angle · worm's-eye allowed range |
| Section 2 Distance and gaze | Part 4 Distance: nine shots | `04_shot.html` | Haru | Height that frames · medium · full and long · over-the-shoulder and Dutch angle |
| | Part 5 Gaze and light | `05_gaze_light.html` | Artist Teacher, Sia | Gaze toward the viewer · gaze away · color temperature · light ratio |
| | Part 6 Expression intensity × angle | `06_expression.html` | Haru, Sia, Moa | Emotion sheet · intensity % · combinations · angle correction |
| Section 3 Keeping it on a sheet | Part 7 Camera that captures motion | `07_motion.html` | Artist Teacher + model set | Key poses · camera position · front space · motion log |
| | Part 8 Shot sheet and spec | `08_shot_sheet.html` | Four models | JSON spec · shot sheet · file names · consistency |
| | Part 9 Failure case lab | `09_failure_lab.html` | All | Five-line diagnosis · eight failures · school style and age |
| | Part 10 Practice studio | `practice/index.html` | All | Shoot set · shot guess · shot workshop · diagnosis desk |

Each part includes the manuscript's example, the lab version, the fitting shoot gallery, a "line crossed" break, and two activities: make it yourself with prompts.

## Principles and sources

Only the character design portion of the prompt-engineering book manuscript (proofread draft 01) was used — the character-related parts of Chapter 7 (7.1–7.7). The mascot planning (7.3.3) was not used because it does not fit the camera-angle topic. Example prompts are quoted verbatim with lab versions added. The business analysis, logo, mascot, music, and video portions of Chapters 5 and 6 were not used. All formula models and numbers are illustrative example values.

The fitting shots use only the camera values, poses, and lighting from 61 reference images, remade with lab models (the reference images themselves are not included in the repository). The fitting-mall outfits are split into target lines for ages 10s to 40s, and all models wearing them are adults (Haru, Sia, and Moa in their early 20s; Artist Teacher in her late 20s). School-style outfits are treated as fashion, and the request prompts state the adult age. Image content follows the project-wide content standard (under 19 adult content), and reference images with heavy exposure had their outfits revised.

## Build and checks

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip, checklist.csv) — 참고 그림 폴더를 주면 컨버팅 꾸러미도
python3 build/make_genspark.py    # Genspark 작업 꾸러미(대화별 전체 프롬프트) — 참고 그림 폴더를 주면 컨버팅 포함 전체판
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

Put images in `assets/img/{key}.webp` and rebuild; the "image in preparation" placeholders are replaced with the images. The image list is in `checklist.csv`, and the request prompts are in `docs/image_requests/`.

The character names, settings, and images may not be used without the permission of the copyright holder, Ahn Sangsun.

---

<a id="zh"></a>

# 先画结构 实验室 15 · 镜头角度篇

**角色不变，只移动摄影机。** 实验室变成一天的试穿商城拍摄棚。导演果蝇、摄影指导博士·算盘宝、工作人员X1（灯光）·X2（记录）·X3（连续性），试穿模特Haru·西娅·茉雅·作画老师。把摄影机位置用水平旋转·上下·距离三个数字记录，同时设计九种镜头·视线·光线·表情强度，并整理动态镜头、镜头表和规格书的实验室讲解。导演和摄影指导偶尔会提出过激的姿势要求，模特们会接受3~5次，超过则会说“超线了”。

- 网站：https://adminmrobo.github.io/drawing_lab_15/index.zh.html
- 作者 安尚善（(株)M-Robo 代表）· [作者介绍](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列有韩语原版和6个外语版本可供阅读。

- 选择方法：在页面顶部菜单的🌐语言选择框或右下角🌐横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言受支持，会切换到该语言版本。直接输入翻译版地址则直接打开。
- 在地址末尾加上`?lang=en`之类即可直接以该语言打开。
- 语言版文件名格式为`名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_15/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_15/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_15/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_15/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_15/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_15/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_15/index.vi.html) |
<!-- /i18n:langtable -->

## 结构

| 篇 | 节 | 文件 | 模型 | 阶段 |
|---|---|---|---|---|
| 第1篇 站到摄影机前 | 第1部分 提示词六个部件 | `01_six_parts.html` | 晓露 | 六个要素 · 每次一个部件 · 多模态 · 规范化 |
| | 第2部分 左右环绕 | `02_yaw.html` | 西娅 | 摄影机轨道 · 可见宽度cos · 侧脸轮廓 · 3/4 |
| | 第3部分 上下移动 | `03_pitch.html` | 茉雅 | 视平线 · 仰拍 · 俯拍 · 虫眼视角允许范围 |
| 第2篇 距离与视线 | 第4部分 距离：九种镜头 | `04_shot.html` | 晓露 | 收纳的高度 · 中景 · 全景与远景 · 过肩与倾斜 |
| | 第5部分 视线与光线 | `05_gaze_light.html` | 作画老师·西娅 | 看向我的眼睛 · 避开视线 · 色温 · 灯光费用 |
| | 第6部分 表情强度 × 角度 | `06_expression.html` | Haru·西娅·茉雅 | 情绪表 · 强度% · 组合 · 角度修正 |
| 第3篇 用表格留下记录 | 第7部分 拍摄运动的摄影机 | `07_motion.html` | 作画老师 + 模特三人 | 关键姿势 · 摄影机位置 · 前方留白 · 动作记录 |
| | 第8部分 镜头表与规格书 | `08_shot_sheet.html` | 模特四人 | JSON规格书 · 镜头表 · 文件名 · 一致性 |
| | 第9部分 失败案例实验室 | `09_failure_lab.html` | 全员 | 诊断五行 · 八种失败 · 校服风与年龄 |
| | 第10部分 实战练习场 | `practice/index.html` | 全员 | 拍摄片场 · 镜头辨别台 · 镜头句子工坊 · 诊断台 |

每部分都有书稿示例与实验室版本、试穿拍摄画廊、“超线了”休息提示，以及2个用提示词亲自制作的练习。

## 原理与出处

仅从提示词工程书稿（校对第01版）中摘取角色设计部分 — 第7章（7.1~7.7）的角色部分。吉祥物企划（7.3.3）与摄影机角度主题不符，未采用。示例提示词按原文引用并附上实验室版本。第5、6章的创业分析·标志·吉祥物·音乐·视频部分未采用。公式模型和数字均为说明用的示例值。

试穿镜头仅从61张参考图中取出摄影机数值·姿势·光线，替换为实验室模特（参考图本身未放入仓库）。试穿服装按10~40岁目标线划分，穿着的模特均为成年人（Haru·西娅·茉雅为20 岁出头，作画老师为20多岁后半）。校服风服装作为流行穿搭处理，请求文中附上成年年龄。画面的露骨程度遵循项目通用标准（19岁以下成人向内容不允许），暴露较多的参考图已修改服装。

## 构建与检查

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip, checklist.csv) — 참고 그림 폴더를 주면 컨버팅 꾸러미도
python3 build/make_genspark.py    # Genspark 작업 꾸러미(대화별 전체 프롬프트) — 참고 그림 폴더를 주면 컨버팅 포함 전체판
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

将图片放入`assets/img/{键}.webp`后重新构建，“图片准备中”位置会换成图片。图片清单在`checklist.csv`，请求文在`docs/image_requests/`。

角色名称·设定·图片未经版权所有者安尚善许可，不得使用。

---

<a id="ja"></a>

# 構造から描く 研究室15 · カメラアングル編

**キャラクターはそのまま、カメラだけを動かす。** 研究室が一日だけ、ショッピングモールの撮影スタジオになります。監督ショウジョウバエ、撮影技師の博士・アバボット、スタッフX1（光）・X2（記録）・X3（連続性）、フィッティングモデルのハル・シア・モア・作画先生。カメラの位置を横回転・上下・距離の3つの数字で書き、9種のショット・視線・光・表情の強さを一緒に設計し、動くカット、ショットシートと仕様書まで整理する研究室の解説です。監督と撮影技師がたまに過激なポーズを頼むと、モデルたちは3〜5回まで受け入れ、それを超えると「ここまで」と叱ります。

- サイト：https://adminmrobo.github.io/drawing_lab_15/index.ja.html
- 文 · 安尚善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語のときその言語版に移ります。翻訳版のアドレスで入ればそのまま開きます。
- アドレスの最後に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_15/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_15/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_15/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_15/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_15/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_15/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_15/index.vi.html) |
<!-- /i18n:langtable -->

## 構成

| 関 | Part | ファイル | モデル | 段階 |
|---|---|---|---|---|
| 第1関 カメラの前に立つ | 1部 プロンプトの6つのパーツ | `01_six_parts.html` | Haru | 6つの要素 · 一つのパーツだけ · マルチモーダル · 正規化 |
| | 2部 横に回る | `02_yaw.html` | シア | カメラの軌道 · 写る幅 cos · 横顔 · 3/4 |
| | 3部 上下に | `03_pitch.html` | モア | 目の高さ · ロー · ハイ · ワームズアイ の許容範囲 |
| 第2関 距離と視線 | 4部 距離：9種のショット | `04_shot.html` | Haru | 写る高さ · ミディアム · フルとロング · オーバーザショルダーとダッチ |
| | 5部 視線と光 | `05_gaze_light.html` | 作画先生・シア | こちらを見る目 · そらす目 · 色温度 · 照明費 |
| | 6部 表情の強さ × アングル | `06_expression.html` | ハル・シア・モア | 感情シート · 強さ％ · 組み合わせ · アングルの補正 |
| 第3関 シートに残す | 7部 動きを撮るカメラ | `07_motion.html` | 作画先生 + モデル3人 | キーポーズ · カメラの位置 · 前の余白 · 動作の記録 |
| | 8部 ショットシートと仕様書 | `08_shot_sheet.html` | モデル4人 | JSON仕様書 · ショットシート · ファイル名 · 一貫性 |
| | 9部 失敗事例の実験室 | `09_failure_lab.html` | 全員 | 診断の5行 · 失敗8種 · 制服風と年齢 |
| | 10部 実践の練習場 | `practice/index.html` | 全員 | 撮影セット · ショット判別台 · ショット文章の工房 · 診断デスク |

部ごとに原稿の例、研究室版、フィッティング撮影ギャラリー、「ここまで」の休憩、プロンプトで自分で作ってみる の2つがあります。

## 原理と出典

プロンプトエンジニアリングの書籍原稿（校閲01版）のうち、キャラクターデザインの部分だけを取り出しました — 7章（7.1〜7.7）のキャラクター部分。マスコットの企画（7.3.3）はカメラアングルのテーマに合わないため使いませんでした。例示プロンプトは原文のまま引用し、研究室版を添えました。5章・6章の起業分析・ロゴ・マスコット・音楽・動画の部分は使っていません。数式モデルと数字はすべて説明用の例示値です。

フィッティングのカットは、参考の絵61枚からカメラの値・ポーズ・光だけを取り出し、研究室のモデルに置き換えたものです（参考の絵そのものはリポジトリに入れていません）。フィッティングモールの衣装は10代〜40代のターゲットラインに分けました。着るモデルはすべて成人です（ハル・シア・モア20代前半、作画先生20代後半）。制服風の衣装は流行のファッションとして扱い、依頼文には成人の年齢も一緒に書きます。絵の露出の基準はプロジェクト共通の基準（19歳未満の性的表現なし）に従い、露出の強い参考の絵は衣装を描き直しました。

## ビルドと点検

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip, checklist.csv) — 참고 그림 폴더를 주면 컨버팅 꾸러미도
python3 build/make_genspark.py    # Genspark 작업 꾸러미(대화별 전체 프롬프트) — 참고 그림 폴더를 주면 컨버팅 포함 전체판
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

絵は `assets/img/{キー}.webp` に入れて再ビルドすると、「絵の準備中」の場所が絵に変わります。絵の一覧は `checklist.csv`、依頼文は `docs/image_requests/` です。

キャラクターの名前・設定・絵は、著作権者の安尚善の許諾なしに使用できません。

---

<a id="uz"></a>

# Avval tuzilmani chizish tadqiqot xonasi 15 · kamera burchagi

**Personaj o‘zgarmaydi, faqat kamera ko‘chadi.** Laboratoriya bir kun davomida kiyim suratga olish studiyasiga aylanadi. Direktor Chivin, operatorlar Doktor va AbaBot, yordamchilar X1 (yorug‘lik), X2 (yozuv), X3 (uzluksizlik), kiyim modellari Haru, Sia, Moa va Chizmachi ustoz. Kamera joyi yon aylanish, balandlik va masofa uchta raqam bilan yoziladi; 9 kadr turi, qarash, yorug‘lik va ifoda kuchi birgalikda loyihalanadi; harakatlanuvchi kadrlar, kadr varag‘i va spetsifikatsiya ham tuziladi. Direktor va operator ba’zan haddan tashqari pozani so‘raydi — modellar 3–5 martagacha qabul qiladi, undan oshsa «chegaradan o‘tdi» deb ogohlantiradi.

- Sayt: https://adminmrobo.github.io/drawing_lab_15/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriya koreys tilidagi asl nusxa va 6 ta chet el tilidagi nashr bilan ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovchi yoki pastki o‘ng burchakdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi marta kirilganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nashrga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shilsa, o‘sha tilda darhol ochiladi.
- Til nashri fayl nomi `nom.til-kodi.html` ko‘rinishida bo‘ladi.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_15/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_15/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_15/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_15/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_15/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_15/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_15/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi

| Bo‘lim | Bo‘lim | Fayllar | model | Bosqich |
|---|---|---|---|---|
| 1-bo‘lim Kamera oldida turish | 1-bo‘lim Prompt oltita qismi | `01_six_parts.html` | Haru | Oltita element · bitta bo‘lak · multimodal · normallashtirish |
| | 2-bo‘lim Yonga aylanish | `02_yaw.html` | Sia | Kamera orbitasi · ko‘rinadigan kenglik cos · yon chiziq · 3/4 |
| | 3-bo‘lim Yuqoriga-pastga | `03_pitch.html` | Moa | Ko‘z balandligi · past · yuqori · chuvalchang ko‘zi ruxsat etilgan chegaralari |
| 2-bo‘lim Masofa va qarash | 4-bo‘lim Masofa: 9 kadr | `04_shot.html` | Haru | Joylashuv balandligi · o‘rta · to‘liq va uzoq · yelka orqasidan va qiyshiq |
| | 5-bo‘lim Qarash va yorug‘lik | `05_gaze_light.html` | Chizmachi ustoz · Sia | Bizga qaragan ko‘z · yonga qaragan ko‘z · rang harorati · yoritish kuchi |
| | 6-bo‘lim Ifoda kuchi × burchak | `06_expression.html` | Haru · Sia · Moa | Emotsiya varag‘i · kuch % · birikma · burchak tuzatish |
| 3-bo‘lim Varaqda qayd etish | 7-bo‘lim Harakatni suratga olgan kamera | `07_motion.html` | Chizmachi ustoz + uchta model | Asosiy pozalar · kamera joyi · oldingi bo‘sh joy · harakat yozuvi |
| | 8-bo‘lim Kadr varag‘i va spetsifikatsiya | `08_shot_sheet.html` | To‘rt model | JSON spetsifikatsiya · kadr varag‘i · fayl nomi · izchillik |
| | 9-bo‘lim Xato laboratoriyasi | `09_failure_lab.html` | Hammasi | Besh qatorlik tashxis · 8 xato · maktab uslubi va yosh |
| | 10-bo‘lim Amaliyot maydoni | `practice/index.html` | Hammasi | Suratga olish studiyasi · Kadr aniqlovchi · Kadr so‘z ustaxonasi · Tashxis stoli |

Har bo‘limda asl matndagi namunalar, laboratoriya varianti, kiyim suratga olish galereyasi, «chegaradan o‘tdi» dam olish nuqtasi va o‘zingiz promptdan yasash uchun 2 ta mashq bor.

## Asos va manbalar

Prompt muhandisligi kitobi qo‘lyozmasidan faqat personaj dizayni qismi olindi — 7-bob (7.1–7.7) personaj qismi. Brend rejalashtirish (7.3.3) kamera burchagi mavzusiga mos kelmagani uchun olinmadi. Namunaviy promptlar asl matnda keltirilgan va laboratoriya varianti qo‘shilgan. 5- va 6-boblardagi startap tahlili, logotip, talisman, musiqa va video qismlari olinmadi. Barcha formula modellari va sonlar tushuntirish uchun misol qiymatlar.

Kiyim suratlari 61 ta mos rasmdan faqat kamera qiymatlari, poza va yorug‘lik olinib, laboratoriya modellariga almashtirilgan (asl rasmlar repozitoriyga kiritilmagan). Kiyim do‘koni 10–40 yoshli maqsadli liniyalarga bo‘lingan, kiyim modellari hammasi kattalar (Haru, Sia, Moa — 20 yoshlar boshida, Chizmachi ustoz — 20 yoshlarning oxirida). Maktab uslubidagi kiyim moda sifatida ko‘rib chiqiladi va so‘rovda kattalik yoshi yoziladi. Rasm darajasi loyiha umumiy me’yoriga (19 yoshgacha bo‘lgan voyaga yetmaganlar uchun ochiq bo‘lmagan) mos keladi; kuchli ochiq ko‘ringan namuna rasmlarning kiyimi o‘zgartirilgan.

## Yig‘ish va tekshiruv

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip, checklist.csv) — 참고 그림 폴더를 주면 컨버팅 꾸러미도
python3 build/make_genspark.py    # Genspark 작업 꾸러미(대화별 전체 프롬프트) — 참고 그림 폴더를 주면 컨버팅 포함 전체판
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

Rasmlar `assets/img/{kalit}.webp` ga joylansa va qayta yig‘ilsa, «rasm tayyorlanmoqda» joylari rasmga almashadi. Rasmlar ro‘yxati `checklist.csv`, so‘rov matnlari `docs/image_requests/` da.

Personaj ismlari, sozlamalari va rasmlari huquq egasi Ahn Sangsunning ruxsatisiz ishlatilishi mumkin emas.

---

<a id="ru"></a>

# Лаборатория «Сначала структура» 15 · часть о ракурсе камеры

**Персонаж остаётся тем же, меняется только камера.** Лаборатория на один день становится съёмочной студией для магазина одежды. Режиссёр Дрозофила, операторы Доктор и АбаБот, шаги X1 (свет), X2 (учёт), X3 (непрерывность), модели для примерки Хару, Сия, Моа и Учитель Жаксо. Положение камеры записывается тремя числами — поворот вбок, наклон вверх-вниз и расстояние; здесь же проектируются 9 типов кадров, взгляд, свет и сила выражения, движущиеся кадры, лист кадров и спецификация. Если режиссёр или оператор время от времени просит слишком резкие позы, модели принимают просьбы до 3–5 раз, а дальше говорят «Вы перешли границу».

- Сайт: https://adminmrobo.github.io/drawing_lab_15/index.ru.html
- Автор · Ан Сансун (генеральный директор M-Robo) · [Об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Языки

Эту серию можно читать на корейском оригинале и на шести иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или в правом нижнем баннере 🌐. Выбранный язык запоминается в браузере.
- Автоматический переход: при первом открытии корейской страницы, если язык браузера поддерживается, вы будете перенаправлены на его версию. Если вы открыли адрес перевода, он открывается как есть.
- Добавьте в конец адреса `?lang=en`, например, чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Языки | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_15/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_15/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_15/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_15/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_15/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_15/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_15/index.vi.html) |
<!-- /i18n:langtable -->

## Состав

| Раздел | Часть | Файлы | модель | Этап |
|---|---|---|---|---|
| Раздел 1. Встать перед камерой | Часть 1. Шесть частей промпта | `01_six_parts.html` | Хару | Шесть элементов · один кусок за раз · мультимодальность · нормализация |
| | Часть 2. Повернуться вбок | `02_yaw.html` | Сия | Орбита камеры · ширина кадра cos · профиль · 3/4 |
| | Часть 3. Вверх и вниз | `03_pitch.html` | Моа | Уровень глаз · нижний · верхний · «глазами червяка» — допуски |
| Раздел 2. Расстояние и взгляд | Часть 4. Расстояние: девять кадров | `04_shot.html` | Хару | Высота кадра · средний · общий и дальний · через плечо и наклон |
| | Часть 5. Взгляд и свет | `05_gaze_light.html` | Учитель Жаксо, Сия | Взгляд на зрителя · взгляд в сторону · цветовая температура · мощность света |
| | Часть 6. Сила выражения × ракурс | `06_expression.html` | Хару, Сия, Моа | Эмоциональный лист · сила в % · сочетания · коррекция ракурса |
| Раздел 3. Сохранить в листе | Часть 7. Камера, снимающая движение | `07_motion.html` | Учитель Жаксо + три модели | Ключевые позы · место камеры · пространство впереди · запись движения |
| | Часть 8. Лист кадров и спецификация | `08_shot_sheet.html` | Четыре модели | JSON-спецификация · лист кадров · имена файлов · согласованность |
| | Часть 9. Лаборатория разбора ошибок | `09_failure_lab.html` | Все | Пять строк диагностики · восемь ошибок · школьный стиль и возраст |
| | Часть 10. Практический полигон | `practice/index.html` | Все | Съёмочная площадка · стол разбора кадров · мастерская фраз кадра · диагностический стол |

В каждой части есть пример из рукописи, лабораторная версия, галерея съёмок для примерки, «перегиб» — место для отдыха, и два упражнения: создать самому по промпту.

## Принципы и источники

Из рукописи книги о промпт-инжиниринге (редакция 01) взята только часть о дизайне персонажей — части 7.1–7.7 главы 7. Планирование талисманов (7.3.3) в тему ракурсов камеры не вошло, поэтому его не использовали. Примеры промптов приведены дословно, с добавлением лабораторной версии. Части 5 и 6 — анализ стартапа, логотипы, талисманы, музыка и видео — не использовались. Все математические модели и цифры — примеры для пояснения.

Кадры примерки созданы на основе значений камеры, поз и света из 61 справочного снимка, переделанного в модели лаборатории (сами справочные снимки в репозиторий не включены). Одежда в магазине разделена по линиям для возраста от 10 до 40 лет, все модели в одежде — взрослые (Хару, Сия и Моа — 20 с небольшим, Учитель Жаксо — конец 20-х). Одежда в школьном стиле рассматривается как модный наряд, и в запросах указывается взрослый возраст. Уровень откровенности изображений соответствует общему стандарту проекта (не для лиц младше 19 лет), а откровенные справочные снимки переделаны с изменением одежды.

## Сборка и проверка

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip, checklist.csv) — 참고 그림 폴더를 주면 컨버팅 꾸러미도
python3 build/make_genspark.py    # Genspark 작업 꾸러미(대화별 전체 프롬프트) — 참고 그림 폴더를 주면 컨버팅 포함 전체판
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

Рисунки кладутся в `assets/img/{ключ}.webp`, после пересборки заглушки «рисунок готовится» заменяются картинками. Список рисунков — `checklist.csv`, запросы — `docs/image_requests/`.

Имена, настройки и рисунки персонажей не могут использоваться без разрешения автора-правообладателя Ан Сансуна.

---

<a id="vi"></a>

# Vẽ cấu trúc trước · Phòng nghiên cứu 15 · Phần góc máy

**Nhân vật giữ nguyên, chỉ đổi máy quay.** Phòng thí nghiệm trở thành trường quay thử đồ trong một ngày. Đạo diễn Ruồi giấm, quay phim Tiến sĩ và AbaBot, bước X1 (ánh sáng), X2 (ghi chép), X3 (liên tục), người mẫu Haru, Sia, Moa và Thầy Jakhwa. Ghi vị trí máy bằng ba con số (xoay ngang, lên xuống, khoảng cách), thiết kế chín cú máy, ánh mắt, ánh sáng, độ mạnh biểu cảm, cú máy chuyển động, bảng cú máy và tài liệu hóa. Khi đạo diễn và quay phim thỉnh thoảng đòi dáng quá đà, người mẫu nhận 3 đến 5 lần, vượt quá thì bị mắng "đã vượt quá giới hạn".

- Trang web: https://adminmrobo.github.io/drawing_lab_15/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và sáu bản ngoại ngữ.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên menu đầu trang hoặc banner 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ, trang sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở nguyên như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_15/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_15/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_15/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_15/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_15/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_15/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_15/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc

| Hồi | Phần | Tệp | Người mẫu | Bước |
|---|---|---|---|---|
| Hồi 1 Đứng trước máy quay | Phần 1 Sáu thành phần prompt | `01_six_parts.html` | Haru | Sáu thành phần · chỉ một mảnh · đa phương thức · chuẩn hóa |
| | Phần 2 Xoay ngang | `02_yaw.html` | Sia | Quỹ đạo máy · cos của bề rộng nhìn thấy · đường bên · 3/4 |
| | Phần 3 Lên xuống | `03_pitch.html` | Moa | Tầm mắt · góc nhìn từ dưới · từ trên · dung sai góc mắt sâu |
| Hồi 2 Khoảng cách và ánh mắt | Phần 4 Khoảng cách: chín cú máy | `04_shot.html` | Haru | Độ cao khung · trung cảnh · toàn và xa · qua vai và nghiêng |
| | Phần 5 Ánh mắt và ánh sáng | `05_gaze_light.html` | Thầy Jakhwa·Sia | Mắt nhìn mình · mắt nhìn nghiêng · nhiệt độ màu · độ sáng |
| | Phần 6 Độ mạnh biểu cảm × góc | `06_expression.html` | Haru·Sia·Moa | Bảng cảm xúc · độ mạnh % · tổ hợp · chỉnh góc |
| Hồi 3 Lưu lại bằng bảng | Phần 7 Máy quay bắt chuyển động | `07_motion.html` | Thầy Jakhwa + bộ ba người mẫu | Tư thế khóa · vị trí máy · khoảng trống phía trước · ghi động tác |
| | Phần 8 Bảng cú máy và thông số | `08_shot_sheet.html` | Bộ bốn người mẫu | Thông số JSON · bảng cú máy · tên tệp · tính nhất quán |
| | Phần 9 Phòng thí nghiệm thất bại | `09_failure_lab.html` | Toàn bộ | Năm dòng chẩn đoán · tám loại thất bại · đồng phục và tuổi |
| | Phần 10 Phòng luyện tập thực chiến | `practice/index.html` | Toàn bộ | Trường quay · Bàn phân biệt · Xưởng câu · Bàn chẩn đoán |

Mỗi phần đều có ví dụ từ bản thảo, phiên bản của phòng thí nghiệm, phòng trưng bày quay thử đồ, phần "đã vượt quá giới hạn" và hai bài tự làm bằng prompt.

## Nguyên lý và nguồn

Chỉ lấy phần thiết kế nhân vật từ bản thảo sách về kỹ thuật prompt (bản hiệu đính 01) — phần nhân vật của chương 7 (7.1–7.7). Phần lập kế hoạch linh vật (7.3.3) không hợp với chủ đề góc máy nên không dùng. Prompt mẫu được trích nguyên văn và thêm phiên bản của phòng thí nghiệm. Phần chương 5 và 6 về phân tích khởi nghiệp, logo, linh vật, nhạc và video không được dùng. Mọi mô hình công thức và con số đều là giá trị ví dụ để giải thích.

Các khung hình thử đồ chỉ lấy giá trị máy, dáng và ánh sáng từ 61 hình tham khảo rồi đổi sang người mẫu của phòng thí nghiệm (không đưa hình tham khảo gốc vào kho mã). Trang phục của cửa hàng được chia theo dòng cho khách 10 đến 40 tuổi, và các người mẫu mặc đồ đều là người lớn (Haru, Sia, Moa đầu tuổi 20, Thầy Jakhwa cuối 20). Trang phục kiểu đồng phục được xử lý như thời trang thịnh hành, và yêu cầu luôn ghi kèm tuổi người lớn. Mức độ hình ảnh tuân theo chuẩn chung của dự án (dưới mức dành cho người trưởng thành 19+), và các hình tham khảo lộ nhiều được sửa lại trang phục.

## Xây dựng và kiểm tra

```
python3 build/build.py            # 페이지 + assets/panels.js
python3 build/check_numbers.py    # 본문 숫자 검산
python3 build/make_og.py          # 공유 미리보기
python3 build/make_requests.py    # 그림 요청 꾸러미(docs/*.zip, checklist.csv) — 참고 그림 폴더를 주면 컨버팅 꾸러미도
python3 build/make_genspark.py    # Genspark 작업 꾸러미(대화별 전체 프롬프트) — 참고 그림 폴더를 주면 컨버팅 포함 전체판
python3 build/check_pages.py      # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py   # 연습장 미션 판정 (로컬 서버 8765)
```

Đặt hình vào `assets/img/{khóa}.webp` rồi dựng lại, các ô "đang chuẩn bị hình" sẽ được thay bằng hình. Danh sách hình ở `checklist.csv`, yêu cầu hình ở `docs/image_requests/`.

Tên, thiết lập và hình ảnh của nhân vật thuộc quyền tác giả của Ahn Sangsun và không được sử dụng khi chưa có sự cho phép.
