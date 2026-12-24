# -*- coding: utf-8 -*-
"""구조 분해 페이지의 자료. 좌표는 600×900 그림에서 눈으로 짚은 위치이고, 비율과 각도는 이 좌표로 계산한다."""
import math
def D(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])
def tilt(a, b):
    t = math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])); return "거의 수평" if abs(t) < 1.5 else f"{abs(t):.0f}°, 화면 {'오른쪽' if t > 0 else '왼쪽'}이 낮음"
HARU = "Haru, an adult woman in her twenties, long straight pink hair with navy streaks, one thick navy streak down the center of the bangs, two round hair buns, blue eyes"
SIA = "Sia, an adult woman in her twenties, long straight jet-black hair, gray eyes, small silver drop earrings"
MOA = "Moa, an adult woman in her twenties, long wavy ash-beige hair, white frilled headband, white ribbon over her LEFT ear (viewer's right), amber eyes"
DOC = "the Professor, an adult man in his thirties, spiky charcoal hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses"
TEA = "the Art Teacher, an adult woman in her late thirties, chin-length dark navy bob, a small yellow pencil-shaped hairpin on the viewer's right, calm narrow eyes"
def P(c,*d,w=5): return [("path",q,c,w) for q in d]
def L(c,*p,w=3): return [("line",list(q),c,w) for q in p]
def dots(c,r,*p): return [("dot",q,c,r) for q in p]
def cir(cx,cy,r,c="T"): return P(c,f"M{cx-r},{cy} a{r},{r} 0 1,0 {2*r},0 a{r},{r} 0 1,0 {-2*r},0")
def ew(p): return max(x for x,_ in p)-min(x for x,_ in p)
def eh(p): return max(y for _,y in p)-min(y for _,y in p)
def face_o(cx,top,eye,hw,chin,cc=None):
    k=cx if cc is None else cc
    return P("out",f"M{cx},{top} C{cx-hw*.8:g},{top} {cx-hw-8},{eye-90} {cx-hw},{eye} C{cx-hw+3},{eye+(chin-eye)*.5:g} {k-hw*.6:g},{chin-28} {k},{chin} C{k+hw*.6:g},{chin-28} {cx+hw-3},{eye+(chin-eye)*.5:g} {cx+hw},{eye} C{cx+hw+8},{eye-90} {cx+hw*.8:g},{top} {cx},{top}Z",w=3)
FT="구조 분해 방식은 18편 포즈 구조도에서 이어졌습니다. 자리는 자동 추출이 아니라 그림을 보고 직접 짚었습니다."
APR=", wearing a black dress with a white frilled apron and a gray bow";HOOD=", wearing a lavender hoodie and a white lab coat";CARD=", wearing a camel cardigan over a white blouse with a plaid bow"
def wig(who,style,eyes): return who.split(", an adult")[0]+", an adult woman in her twenties; HAIRSTYLE CHANGE (a wig, ignore the hairstyle of the reference): "+style+"; "+eyes+" eyes"
def hx(*ps): return [("poly",p,"eye",.16) for p in ps]
def br(a,b): return f"{abs(math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))):.0f}°"
CLOSE="Framing: close-up portrait, the head fills most of the picture, cropped at the upper chest; not a full-body picture."
UP="Framing: upper body from the top of the head to the waist, the figure fills the picture; not a full-body picture."
FULL="Framing: full body, head to toe inside the frame, front view."
FACE_EN="It is a facial expression map: red lines = eyebrows, blue shapes = eyes with filled blue irises, orange shape = mouth, golden dots = sweat drops, golden lines = tears, magenta lines = symbols such as blush, gloom or trembling, golden arrow = gaze direction, green = glasses, yellow = the character's right arm and hand, red limb with dots = left arm and hand, teal = face center and eye level, gray = outlines."
META = dict(repo="drawing_lab_15", series="구조 먼저 그리기 연구실 15 · 카메라 앵글 편", short="카메라 앵글 편", h1="구조 분해 — 완성된 그림에서 카메라를 찾는다",
 desc="완성 그림 6장에서 카메라의 방향, 높이, 기울기를 거꾸로 찾아내고, 그 구조를 문장으로 옮겨 다시 만듭니다.",
 lead="그림에는 카메라가 보이지 않습니다. 그래도 지평선, 멀어지는 선, 가까운 곳과 먼 곳의 크기를 재면 카메라가 어디에 있었는지 알 수 있습니다.",
 how="그림마다 완성 그림, 구조만, 겹쳐 보기를 나란히 놓았습니다. 몸은 관절로, 카메라는 청록 선으로 표시했습니다. 청록 선이 모이는 곳이 소실점이고, 가로 점선이 카메라의 눈높이입니다.",
 note="옷에 가린 골반과 무릎은 옷의 모양으로 짐작했습니다. 지평선과 소실점은 배경의 선을 눈으로 늘여 찾은 값입니다.",
 key=[("N","머리"),("RA","오른팔"),("LA","왼팔"),("RL","오른다리"),("LL","왼다리"),("T","어깨와 골반"),("ln","카메라 눈높이와 멀어지는 선"),("ten","카메라에 가까워 커진 곳"),("out","배경")],
 guide_en="It is a pose and camera map: gray oval = head, green = shoulders and hips, yellow = the character's right arm, red = left arm, purple = right leg, blue = left leg, teal lines = perspective lines and the horizon, orange outline = the part closest to the camera, gray lines = background edges.",foot=FT)
J1=dict(nose=(318,140),neck=(303,182),Rs=(236,205),Ls=(370,205),Re=(186,290),Rw=(262,345),Le=(378,305),Lw=(402,440),Rh=(280,335),Lh=(358,335),Rk=(278,580),Lk=(340,580),Ra=(284,795),La=(330,790))
q1=[("body",J1,(305,108,42,62),865)]+P("out","M178,745 L272,310 L360,310 L437,718",w=3)+[("line",[(330,140),(430,160)],"sun",6,"",True)]
J2=dict(nose=(292,115),neck=(290,165),Rs=(235,190),Ls=(350,190),Re=(205,290),Rw=(188,435),Le=(400,255),Lw=(428,325),Rh=(250,330),Lh=(362,330),Rk=(252,570),Ra=(250,680),Lk=(348,600),La=(330,770))
J2g=dict(J2,Rk=(240,580),Ra=(222,720))
w2=[("line",[(0,800),(600,800)],"ln",3,"9 7")]+L("ln",[(95,900),(235,45)],[(470,900),(338,45)],w=3)
q2=w2+[("body",J2,(288,95,42,56),0),("poly",[(100,650),(150,592),(210,600),(275,690),(295,800),(270,890),(200,890),(165,770),(112,730)],"ten",.2)]
q2g=w2+[("body",J2g,(288,95,42,56),0),("poly",[(160,755),(190,728),(228,734),(258,785),(262,845),(240,878),(200,872),(182,810)],"ten",.2)]
J3=dict(nose=(310,215),neck=(305,250),Rs=(225,272),Ls=(388,272),Re=(202,400),Rw=(252,520),Le=(378,430),Lw=(290,530),Rh=(248,385),Lh=(355,385),Rk=(255,425),Lk=(335,425),Ra=(240,690),La=(288,695))
q3=P("out","M45,62 L505,15 L585,330 L560,785 Q420,800 330,850 L20,865Z",w=3)+[("body",J3,(312,160,68,88),0)]+P("out","M215,690 L212,790 L250,800 L250,690 M265,695 L258,805 L300,805 L302,695",w=3)
J4=dict(nose=(248,205),neck=(270,248),Rs=(208,285),Ls=(355,255),Re=(212,440),Rw=(225,575),Le=(400,295),Lw=(445,305),Rh=(275,475),Lh=(370,475),Rk=(232,640),Lk=(315,575),La=(380,712))
q4=[("body",J4,(240,148,76,98),0),("poly",[(425,300),(440,270),(520,217),(520,245),(490,280),(565,325),(515,325),(522,395),(495,385),(478,340),(465,410),(455,350),(415,395)],"ten",.25)]+P("out","M345,745 L322,850 L345,872 L395,850 L423,720Z",w=3)
J5=dict(neck=(303,222),Ls=(240,228),Rs=(370,228),Le=(228,345),Lw=(210,455),Re=(384,340),Rw=(392,450),Lh=(264,375),Rh=(346,375),Lk=(277,600),La=(300,775),Rk=(330,580),Ra=(318,745))
q5=[("line",[(0,240),(600,240)],"ln",3,"9 7")]+L("ln",[(205,240),(97,25)],[(205,240),(0,520)],[(205,240),(600,700)],[(205,240),(600,130)],w=3)+[("dot",(205,240),"ln",9),("body",J5,(303,150,46,70),830)]+P("out","M190,500 L175,590 L210,622 L246,615 L240,510Z",w=3)
J6=dict(nose=(336,165),neck=(342,205),Rs=(308,228),Ls=(412,225),Re=(312,340),Rw=(318,465),Le=(452,300),Lw=(402,335),Rh=(348,415),Lh=(412,415),Rk=(412,570),Ra=(455,712),Lk=(475,605),La=(520,742))
J6n=dict(neck=(112,318),Ls=(15,395),Rs=(238,350),Re=(292,565),Rw=(338,750),Lh=(115,640),Rh=(245,612))
q6=L("ln",[(195,0),(285,270)],[(5,0),(112,330)],[(350,0),(400,130)],[(500,0),(585,250)],w=3)+[("body",J6,(332,132,44,64),0),("body",J6n,(75,232,72,98),0)]
def lean(a,b): return f"{math.degrees(math.atan2(abs(b[0]-a[0]),abs(b[1]-a[1]))):.0f}°"
SK="Low angle, but nothing is visible under clothing; she wears long trousers."
ITEMS=[
dict(id="yaw",key="st15_yaw",img="cmp_sia_yaw45",name="비스듬히 본 시아 — 카메라가 옆으로 돌았다",lead="인물은 그대로 서 있고 카메라만 둘레를 돌면 어깨가 좁아집니다.",**{"from":("02_yaw.html","2부")},
 s=q1,n=[("어깨 너비 ÷ 머리 높이",f"{134/124:.1f}배","관절 사이로 쟀습니다."),("45도 돌았을 때 남는 너비",f"정면의 {math.cos(math.pi/4)*100:.0f}%","계산한 값입니다. 몸의 두께는 뺐습니다."),("키 ÷ 머리 높이",f"{(865-44)/124:.1f}배","카메라가 눈높이라 비율이 바뀌지 않습니다.")],
 pr=[("방향","카메라가 옆으로 45도 돌아갑니다.","Camera: moved about 45 degrees around the figure, three-quarter view, the body faces the viewer's right."),("높이","카메라는 가슴 높이입니다.","Height: camera at chest height, no looking up or down."),("자세","오른손을 허리에 올립니다.","Pose: right hand on the hip, left arm hanging down, weight on both feet.")],
 fix=("발이 거의 정면을 보고 있어 몸을 돌린 방향과 어긋납니다.","The feet also point toward the viewer's right, matching the body."),
 to="하루로 옮기기",who=HARU+HOOD+", jeans and lavender sneakers",ref="haru_anime_base.png",fr="Framing: full body, head to toe inside the frame, three-quarter view.",why="몸, 얼굴, 발이 모두 같은 방향을 보는지 봅니다."),
dict(id="low",key="st15_low",img="fail3_worm",name="바닥에서 올려다본 모아 — 구두가 머리보다 크다",lead="카메라가 바닥에 붙으면 가까운 발이 커지고 먼 얼굴이 작아집니다.",**{"from":("09_failure_lab.html","9부")},
 s=q2,g=q2g,n=[("구두 바닥 ÷ 머리 높이",f"{(893-592)/(150-42):.1f}배","얼굴보다 구두가 먼저 보입니다."),("카메라 눈높이","아래에서 11%","지평선이 화면 아래쪽에 있습니다."),("세로선","위로 갈수록 모임","나무와 몸이 함께 좁아집니다.")],
 pr=[("높이","카메라를 바닥 가까이 내립니다.","Camera: placed low near the ground, looking up; the horizon is in the lower tenth of the picture."),("크기","앞발은 머리의 1.4배까지만 키웁니다.","Size: the front shoe is about 1.4 times the height of the head, not larger; the head stays clearly readable."),("선","세로선이 위로 갈수록 모입니다.","Lines: tree trunks and the body converge toward the top of the picture.")],
 fix=("구두가 화면을 덮어 인물이 가려집니다. 구조도의 발도 작게 고쳤습니다.",SK),
 to="작화선생으로 옮기기",who=TEA+", wearing a gray button-up shirt, long straight black trousers and black loafers",ref="ref_teacher_sheet.png",fr="Framing: full body, head to toe inside the frame, walking toward the viewer.",bg="Background: a park path with tall trees and a blue sky.",why="발을 줄여도 올려다보는 힘이 남는지 봅니다."),
dict(id="top",key="st15_top",img="f13_2a",name="위에서 본 모아 — 지평선이 없다",lead="머리 위에서 내려다보면 바닥이 화면을 채우고 다리가 짧아집니다.",**{"from":("03_pitch.html","3부")},
 s=q3,n=[("머리부터 발끝까지 ÷ 머리 높이",f"{(805-70)/(248-70):.1f}배","앉은 자세와 앵글이 함께 줄인 값입니다."),("머리 너비 ÷ 두 발의 너비",f"{136/88:.1f}배","가까운 머리가 더 큽니다."),("지평선","화면 밖","바닥만 보입니다.")],
 pr=[("높이","카메라가 머리 위에 있습니다.","Camera: high above the figure looking down steeply; the ground fills the whole picture, no horizon."),("크기","머리가 크고 발이 작습니다.","Size: the head is the largest part, the body shortens toward the small feet at the bottom."),("자세","무릎을 세우고 앉아 두 손을 모읍니다.","Pose: sitting with knees up, both hands clasped in front of the shins, face turned up to the camera.")],
 fix=("그림자가 옆으로 길어 카메라 높이가 헷갈립니다.","The shadow is short and lies close around the body."),
 to="하루로 옮기기",who=HARU+HOOD+", jeans and lavender sneakers",ref="haru_anime_base.png",fr="Framing: the whole seated figure from head to feet inside the frame, seen from above.",bg="Background: a cream picnic mat on green grass seen from above.",why="청바지를 입으면 줄어든 다리 길이가 더 잘 보이는지 봅니다."),
dict(id="reach",key="st15_reach",img="f04_1",name="손을 내민 하루 — 가까운 손이 얼굴만 하다",lead="손이 카메라 쪽으로 나오면 팔은 짧아지고 손은 커집니다.",**{"from":("03_pitch.html","3부")},
 s=q4,n=[("손의 높이 ÷ 얼굴과 머리 높이",f"{(415-217)/(240-48):.1f}배","보통은 0.7배쯤입니다."),("뻗은 팔 ÷ 내린 팔",f"{(D((355,255),(400,295))+D((400,295),(445,305)))/(D((208,285),(212,440))+D((212,440),(225,575))):.2f}배","앞으로 뻗은 팔이 화면에서 짧아졌습니다."),("어깨 선",tilt((208,285),(355,255)),"내민 쪽 어깨가 올라갑니다.")],
 pr=[("손","내민 손을 얼굴만 하게 그립니다.","Hand: her left hand reaches toward the camera with open palm, as large as her face, on the viewer's right."),("팔","뻗은 팔은 짧게 겹칩니다.","Arm: the reaching arm is strongly foreshortened, the sleeve overlaps behind the hand."),("높이","조금 위에서 내려다봅니다.","Camera: slightly above the figure; one knee on the floor, the other foot forward.")],
 fix=("손이 화면 오른쪽 끝에 있어 얼굴과 떨어져 보입니다.","The fingertips point toward the viewer and none of them is cut off by the frame."),
 to="모아로 옮기기",who=MOA+CARD+", long brown trousers and brown loafers",ref="moa_anime_base.png",fr="Framing: the whole crouching figure inside the frame.",why="구조도가 있으면 큰 손의 손가락이 다섯 개로 또렷한지 봅니다."),
dict(id="path",key="st15_path",img="f17_1",name="걸어가는 뒷모습 — 길이 한 점으로 모인다",lead="길, 담장, 가로등을 늘이면 모두 한 점으로 갑니다. 그 높이가 카메라 높이입니다.",**{"from":("02_yaw.html","2부")},
 s=q5,n=[("카메라 눈높이",f"위에서 {240/900*100:.0f}%","인물의 어깨 높이와 거의 같습니다."),("소실점의 자리",f"왼쪽에서 {205/600*100:.0f}%","인물의 왼쪽 뒤에 있습니다."),("키 ÷ 화면 높이",f"{(830-82)/900*100:.0f}%","")],
 pr=[("소실점","길이 왼쪽 뒤의 한 점으로 모입니다.","Perspective: path, fence and lamp posts all converge to one vanishing point behind the figure, slightly left of center, at her shoulder height."),("방향","뒷모습으로 걸어갑니다.","View: seen from directly behind, walking away along the path, arms relaxed, a brown handbag in her left hand."),("높이","카메라는 어깨 높이입니다.","Camera: at shoulder height, level.")],
 fix=("앞으로 가는 발과 뒤에 남은 발이 겹쳐 걷는 모습이 약합니다.","One foot is clearly lifted behind her in mid-step."),
 to="시아로 옮기기",who=SIA+APR+" tied in a large white bow at the back, long skirt, black shoes",ref="sia_anime_base.png",fr="Framing: full body from behind, head to toe inside the frame.",bg="Background: a park path in autumn with golden trees, lamp posts and a stone fence.",why="배경의 선이 정말 한 점으로 모이는지, 구조도를 겹쳐 봅니다."),
dict(id="dutch",key="st15_dutch",img="fail5_dutch",name="기울어진 대화 — 벽이 기울면 불안해진다",lead="카메라를 옆으로 기울이면 벽과 사람이 함께 기웁니다.",**{"from":("09_failure_lab.html","9부")},
 s=q6,n=[("벽의 세로선",lean((195,0),(285,270))+" 기욺","창틀로 쟀습니다."),("먼 인물의 기울기",lean((332,132),(488,727)),"머리에서 두 발의 가운데까지입니다."),("가까운 머리 ÷ 먼 머리",f"{98/64:.1f}배","두 사람의 거리를 보여 줍니다.")],
 pr=[("기울기","화면 전체를 18도쯤 기울입니다.","Camera: dutch angle, walls, door frames and people all lean together by about 18 degrees."),("앞사람","등을 보인 사람을 크게 놓습니다.","Near figure: the Professor from behind on the viewer's left, cut off by the frame, seen from the back of the head to the hips."),("먼 사람","앞사람을 마주 보고 섭니다.","Far figure: Moa stands on the viewer's right, full body, facing the Professor, one hand held out in front of her.")],
 fix=("먼 사람이 아래를 보고 있어 대화하는 느낌이 약합니다.","Moa looks up into the Professor's eyes."),
 to="박사와 모아로 옮기기",who="Two people. First, "+DOC+", wearing a white lab coat. Second, "+MOA+CARD+", long brown skirt, white socks and brown loafers",refs=["doctor_sheet.png","moa_anime_base.png"],fr="Framing: over-the-shoulder shot, vertical.",bg="Background: a laboratory corridor with glass windows.",why="두 사람이 섞이지 않고, 벽과 사람이 같은 각도로 기우는지 봅니다."),
]

META["guide_en"] += " Golden arrow = facing direction. Gray shapes may also be props or shoes."
ITEMS[0]["g"]=[x for x in q1 if not (x[0]=="path" and x[2]=="out")]  # 치마 선은 청바지 인물에게 옮기지 않는다

# 보충 결과까지 넣은 정리
_T=' A는 요청문에 구도를 적지 않아 온몸이 나왔습니다. 구도 줄을 넣어 다시 만들고 있습니다.'
_N={}
_F={'yaw': ('=', '두 그림 모두 몸, 얼굴, 발이 같은 쪽을 봅니다. 다만 45도보다 더 돌아 거의 옆모습에 가깝습니다. 구조도의 어깨 너비를 넣었는데도 각도는 정확히 지켜지지 않았습니다.'), 'low': ('B', '발을 줄여도 나무와 몸이 위로 모여 올려다보는 힘이 남았습니다. B는 몸과 지평선의 자리가 구조도와 거의 겹칩니다. A에는 기준 그림에 있던 스케치북이 따라왔습니다.'), 'top': ('B', 'B는 비스듬한 돗자리의 모양까지 구조도와 겹칩니다. 청바지 덕분에 짧아진 다리도 잘 보입니다. A는 인물이 더 크게 나와 돗자리가 거의 가려졌습니다.'), 'reach': ('B', '두 그림 모두 큰 손의 다섯 손가락이 또렷합니다. B는 손의 크기가 얼굴과 비슷하지만 구조도보다 조금 아래에 놓였습니다. A는 손을 더 높이 들고 얼굴보다 크게 과장했습니다.'), 'path': ('B', '길과 난간, 가로등이 구조도의 소실점으로 모입니다. 뒷발도 들려 걷는 모습이 되었습니다. B는 가방을 왼손에 들었고, A는 요청과 달리 오른손에 들었습니다.'), 'dutch': ('B', '벽과 사람이 같은 각도로 기울고, 박사와 모아가 섞이지 않았습니다. 두 사람의 눈도 마주칩니다. B는 모아의 자리가 구조도와 거의 겹치고, A는 모아가 화면 아래로 내려갔습니다.')}
for _i in ITEMS:
    if _i["id"] in _N: _i["res"]=(_N[_i["id"]][0], _i["res"][1].replace(_T," "+_N[_i["id"]][1]))
    if _i["id"] in _F: _i["res"]=_F[_i["id"]]
    if _i.get("old"): _i["old"]=(_i["old"][0], _i["old"][1].replace("다시 만들고 있습니다","다시 만든 것이 위의 그림입니다"))
META["found"]=['여섯 앵글을 견주어 보니', '카메라를 다루는 그림에서는 여섯 장 가운데 다섯 장에서 구조도를 넣은 쪽이 나았습니다. 소실점, 지평선, 기운 벽은 문장보다 선이 정확합니다.', '몸을 45도로 돌리는 일은 두 방법 모두 지나쳤습니다. 관절 선만으로는 몸의 앞뒤가 드러나지 않기 때문입니다. 다음에는 가슴 상자의 앞면과 옆면을 나누어 그려 보겠습니다.', '기준 그림의 소품도 따라올 수 있습니다. 필요 없는 물건은 ‘손은 비어 있다’처럼 적어 두는 편이 안전합니다.', '한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다.']
