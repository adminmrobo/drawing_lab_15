# 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요). 직접 조작하기 전에는 미션이 판정되지 않아야 하고, 조작하면 판정돼야 한다.
import asyncio
from playwright.async_api import async_playwright
async def setr(page,sc,name,v):
    await page.evaluate("([sc,n,v])=>{const e=document.querySelector('#'+sc+' [name=\"'+n+'\"]');if(e.type==='checkbox'){e.checked=v;}else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}",[sc,name,v])
async def done(page,sc): return await page.evaluate("sc=>[...document.querySelectorAll('#'+sc+' .missions li')].map(l=>l.classList.contains('done'))",sc)
SET={'power':dict(yaw=0,pitch=-15,dist=3.5),'friendly':dict(yaw=45,pitch=0,dist=1.5),'profile':dict(yaw=90,pitch=0,dist=3.5),'space':dict(yaw=0,pitch=10,dist=9)}
WS={'ad':dict(yaw='45',pitch='0',shot='fs',gaze='at',light='day',expr='s10',age='adult'),'memo':dict(yaw='45',pitch='0',shot='ms',gaze='away',light='eve',expr='s10',age='adult')}
SYM=['허공을 본다','키의 대부분','턱 밑만','school uniform','미끄럼틀','새까맣고','반대쪽 귀','180°']
ANS=[2,1,1,4,0,3,4,0]
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        page=await b.new_page();await page.route('**/fonts.g*/**',lambda r: r.abort())
        errs=[];page.on("pageerror",lambda e: errs.append(str(e)))
        await page.goto("http://localhost:8765/practice/index.html#set");await page.wait_for_timeout(800)
        r0=await done(page,'set');print('set before',r0);ok&=not any(r0)
        for t,vals in SET.items():
            await setr(page,'set','target',t)
            for n,v in vals.items(): await setr(page,'set',n,v)
            print(' ',t,await page.evaluate("[...document.querySelectorAll('#set .board div')].map(d=>d.textContent)"))
        r=await done(page,'set');print('set after',r);ok&=all(r)
        await page.click('.tabs button[data-t=guess]')
        r0=await done(page,'guess');print('guess before',r0);ok&=not any(r0)
        for _ in range(45):
            ans=await page.get_attribute('#guess .g1','data-ans')
            await page.click(f'#guess [data-e={ans}]');await page.wait_for_timeout(650)
        r=await done(page,'guess');print('guess after',r);ok&=all(r)
        await page.click('.tabs button[data-t=workshop]')
        r0=await done(page,'workshop');print('workshop before',r0);ok&=not any(r0)
        for goal,vals in WS.items():
            await setr(page,'workshop','goal',goal)
            for n,v in vals.items(): await setr(page,'workshop',n,v)
        r=await done(page,'workshop');print('workshop after',r);ok&=all(r)
        print(' prompt:',(await page.text_content('#workshop .g1 pre'))[:120])
        await page.click('.tabs button[data-t=desk]')
        r0=await done(page,'desk');print('desk before',r0);ok&=not any(r0)
        for _ in range(60):
            sym=await page.text_content('#desk .sym');k=[i for i,s in enumerate(SYM) if s in sym][0]
            await page.click(f"#desk .deskopts button[data-i='{ANS[k]}']");await page.wait_for_timeout(560)
        r=await done(page,'desk');print('desk after',r);ok&=all(r)
        print('errors',errs);ok&=not errs
        await b.close()
    print('미션 점검 통과' if ok else '미션 점검 실패')
asyncio.run(main())
