---
title: 鎬庝箞鍐欐枃绔犲苟鍙戝竷
published: 2026-11-01
description: 缁欒嚜宸辩敤鐨勬搷浣滄墜鍐屸€斺€旀柊澧炰竴绡囨枃绔犮€佹敼閰嶇疆銆佷笂绾跨殑瀹屾暣姝ラ銆?aiPolished: false
image: /assets/images/wallpaper/darknight-night-mobile.webp
imageColor: "#191f38"
tags: [闅忕瑪璁板綍, 鎼缓]
category: 鎼缓
draft: false
lang: zh-CN
author: darknight
licenseName: CC BY-NC-SA 4.0
licenseUrl: https://creativecommons.org/licenses/by-nc-sa/4.0/
comment: true
---

浠ュ悗蹇樹簡灏辨煡杩欑瘒銆傛牳蹇冨彧鏈変竴鍙ワ細**鍦ㄦ湰鍦版敼鏂囦欢锛岀劧鍚?`npm run deploy:cf` 涓婄嚎銆?*

鍩熷悕璧?Cloudflare Pages锛屽彧鏈夎繖涓€鏉￠摼璺€傛湇鍔″櫒閭ｄ唤宸茬粡鍦?2026-11-02 涓嬫帀浜嗭紝浠撳簱鏀规垚鎺?GitHub 瀛樻。銆?
## 鍑嗗宸ヤ綔

鍗氬婧愮爜鍦ㄦ湰鍦?`D:\鏈嶅姟鍣ㄦ祴璇昞blog`銆傝繙绋嬩粨搴撳湪 GitHub锛?
```bash
cd /d/鏈嶅姟鍣ㄦ祴璇?blog
git remote -v
# origin  https://github.com/0sleepingdragon0/darknightBlog.git (push)
```

濡傛灉鏄剧ず鐨勬槸杩欎釜锛岀洿鎺ュ線涓嬭蛋銆?
## 鍐欎竴绡囨柊鏂囩珷

```bash
cd /d/鏈嶅姟鍣ㄦ祴璇?blog
corepack pnpm new-post my-first-note
```

浼氬湪 `src/content/posts/` 涓嬬敓鎴愪竴涓甫 frontmatter 妯℃澘鐨?`my-first-note.md`銆傛枃浠跺悕灏辨槸鏂囩珷缃戝潃锛歚posts/my-first-note`銆?
> 鐢ㄨ嫳鏂囧皬鍐欏姞杩炲瓧绗﹀仛鏂囦欢鍚嶏紝鍒敤涓枃鍜岀┖鏍尖€斺€擴RL 閲屼腑鏂囦細琚浆涔夋垚涓€闀夸覆 `%XX`锛屼笉濂藉垎浜€?
## frontmatter 鎬庝箞鍐?
```yaml
---
title: 鏂囩珷鏍囬
published: 2026-11-02
description: 鎽樿锛屼細鍑虹幇鍦ㄥ垪琛ㄩ〉鍜屾悳绱㈢粨鏋滅殑鍒嗕韩鍗＄墖閲?aiPolished: false          # 涓嶆槸 AI 娑﹁壊杩囩殑灏卞～ false锛屽惁鍒欐枃绔犻《閮ㄤ細鏈夋彁绀?image: /assets/images/wallpaper/darknight-rain.webp   # 灏侀潰鍥撅紝鐣欑┖鍒欎笉鏄剧ず
tags: [鏈哄櫒瀛︿範]
category: 鎶€鏈瑪璁?draft: false               # true = 鍙瓨鍦ㄦ湰鍦帮紝涓嶅彂甯?pinned: false              # true = 棣栭〉缃《
lang: zh-CN
---
```

鍙湁 `title` 鍜?`published` 蹇呭～锛屽叾瀹冮兘鏈夐粯璁ゅ€笺€?
鍐欏畬姝ｆ枃鎻愪氦锛岀劧鍚庨儴缃层€?
## 鍙戝竷

```bash
cd /d/鏈嶅姟鍣ㄦ祴璇?blog
git add src/content/posts/
git commit -m "posts: 鏂板銆婃枃绔犳爣棰樸€?
npm run deploy:cf
git push origin main
```

`deploy:cf` 浼氬厛鎶婃暣鏉℃瀯寤洪摼璺戜竴閬嶏紙鍥炬爣 鈫?LQIP 鈫?鍙嬮摼搴曡壊 鈫?astro build 鈫?瀛椾綋瀛愰泦 鈫?Pagefind锛夛紝鍐嶆妸 `dist` 浼犵粰 Cloudflare銆傛湰鍦拌窇瀹屾暣鏋勫缓涓€鍒嗗閽燂紝涓婁紶鍗婂垎閽熴€傜湅鍒?
```text
鉁?Deployment complete! Take a peek over at https://xxxxxxxx.darknight-alp.pages.dev
```

灏辩畻鎴愬姛浜嗐€傜敓浜у湴鍧€鏄?`https://darknight-alp.pages.dev`锛屽墠闈㈤偅涓插搱甯屾槸杩欐閮ㄧ讲鐨勫揩鐓э紝鐢ㄦ潵楠岃瘉鏀瑰姩涓嶅奖鍝嶅埆浜恒€?
> 濡傛灉涓婁紶鏄剧ず鎴愬姛浣嗙珯鐐规墦涓嶅紑銆佽繑鍥?522锛岃鏄庢渶鍚庢敞鍐?deployment 鐨勮姹備涪浜嗐€傞噸璺戜竴娆?`npm run deploy:cf`锛屾枃浠舵寜鍝堝笇鍘婚噸锛岀瀹屻€?
鏈€鍚庨偅鏉?`git push` 鍙槸瀛樻。锛屼笉 push 涔熶笉褰卞搷绾夸笂鈥斺€旂珯鐐瑰唴瀹瑰畬鍏ㄦ潵鑷湰鍦版瀯寤虹殑 `dist`銆傚弽杩囨潵璇达紝**push 蹇樹簡鍙細涓㈠浠斤紝`deploy:cf` 蹇樹簡鎵嶆槸鐪熸病涓婄嚎**锛屾墍浠ラ『搴忎笂鍏堥儴缃插啀鎺ㄣ€?
GitHub 閭ｆ潯璧?HTTPS锛岀涓€娆′細寮规祻瑙堝櫒璁╀綘鐧诲綍鎺堟潈銆傛湰鏈鸿繛 GitHub 鐨?22 绔彛涓嶉€氾紝鎵€浠ュ埆閰?SSH remote銆備唬鐞嗘病寮€鐨勮瘽 push 浼氬け璐ワ細

```bash
git -c http.proxy=http://127.0.0.1:7897 push origin main
```

## 閮ㄧ讲澶辫触浜嗘€庝箞鍔?
Cloudflare 杩欐潯濡傛灉澶辫触锛屾姤閿欎細鐩存帴鎵撳湪缁堢閲岋紝鏋勫缓闃舵鐨勯敊鍜屼笂浼犻樁娈电殑閿欎竴鐪艰兘鍒嗗紑銆傛瀯寤烘病杩囧氨鎸夋姤閿欐敼锛屾敼瀹岄噸璺戯紱涓婁紶闃舵缃戠粶鏂簡涔熺洿鎺ラ噸璺戯紝`dist` 娌″彉鐨勮瘽鏄浼犮€?
鏈€甯歌鐨勪袱绉嶏細

**鏋勫缓鎶ラ敊锛岀珯鐐规病鏇存柊銆?* 鏀惧績锛岃繖鏃剁嚎涓婅繕鏄笂涓€涓甯哥増鏈€斺€擯ages 鍙湪鏁翠釜 `dist` 涓婁紶鎴愬姛鍚庢墠鍒囨崲鐢熶骇鎸囬拡銆傛寜鎶ラ敊鏀?Markdown 鎴栭厤缃紝閲嶈窇銆?
**frontmatter 鏍￠獙娌¤繃銆?* 涓€鑸槸鏃ユ湡鏍煎紡鍐欓敊浜嗭紙蹇呴』鏄?`YYYY-MM-DD`锛夋垨鑰?`tags` 娌″啓鎴愬垪琛ㄣ€?
## 鏀归厤缃?
绔欑偣绾х殑涓滆タ閮藉湪 `src/config/` 涓嬶紝涓€涓枃浠剁涓€鍧楋細

| 鏂囦欢 | 绠′粈涔?|
|:---|:---|
| `siteConfig.ts` | 绔欏悕銆佺鍚嶃€乁RL銆佸姛鑳藉紑鍏?|
| `profileConfig.ts` | 澶村儚銆佹樀绉般€佺畝浠嬨€佺ぞ浜ら摼鎺?|
| `backgroundWallpaper.ts` | 棣栭〉澹佺焊銆佹爣棰樻枃瀛椼€佹墦瀛楁満 |
| `navBarConfig.ts` | 椤堕儴鑿滃崟 |
| `sidebarConfig.ts` | 渚ц竟鏍忓皬缁勪欢 |
| `themeColor.ts` | 涓婚鑹?|
| `licenseConfig.ts` | 鏂囩珷鐗堟潈澹版槑 |

鏀瑰畬鍚屾牱 `npm run deploy:cf` 涓婄嚎銆?
`siteConfig.ts` 閲岀殑 `pages` 鏄姛鑳藉紑鍏筹紝姣斿鎯冲紑鐩稿唽灏辨妸 `gallery` 鏀规垚 `true`锛?
```ts
pages: {
    friends: true,
    guestbook: true,
    gallery: false,
    bangumi: false,
}
```

## 鎹㈠绾搞€佸姞鍥剧墖

鏀捐繘 `public/assets/images/` 鎴栬€呭畠鐨勫瓙鐩綍锛岀劧鍚庣敤缁濆璺緞寮曠敤锛屾瘮濡?`/assets/images/wallpaper/xxx.webp`銆?
**鐢?webp锛屽埆鐢?png銆?* 鍚屾牱鐨勮鎰燂紝浣撶Н鑳藉皬涓€澶у崐锛岄椤靛姞杞藉叏闈犲畠銆?
杞牸寮忓彲浠ョ敤 `sharp-cli`锛?
```bash
corepack pnpm dlx sharp-cli -i in.png -o out.webp -q 82
```

## 鏈湴棰勮

鏀规牱寮忋€佺湅鎺掔増锛岃捣鏈湴寮€鍙戞湇鍔″櫒鏈€蹇細

```bash
cd /d/鏈嶅姟鍣ㄦ祴璇?blog
corepack pnpm dev
```

`pnpm` 娌″崟鐙锛岀敤 `corepack` 鍓嶇紑璋冿紝瀹冧細鎸?`package.json` 閲岀殑 `packageManager` 瀛楁鎷?9.14.4銆?
涔嬪墠涓€鐩翠互涓烘湰鍦版瀯寤鸿窇涓嶈捣鏉モ€斺€斾富棰樺瓧浣撹鍦ㄦ瀯寤烘椂浠?jsdelivr 鎷夛紝鎬€鐤戠瑪璁版湰杩炰笉涓婂畠锛屾墍浠ュ彧鍦ㄦ湇鍔″櫒涓婃瀯寤恒€傚疄娴嬫槸閿欑殑锛屾湰鍦?`astro build`銆佸瓧浣撳瓙闆嗗寲銆丳agefind 鍏ㄩ兘鑳戒竴娆¤繃锛屾墍浠ョ幇鍦ㄧ殑閮ㄧ讲鎵嶆敼鎴愭湰鍦版瀯寤哄啀涓婁紶銆?
## 鍒仛鐨勪簨

涓嶈鎶婃湇鍔″櫒鍦板潃銆佺櫥褰曠敤鎴峰悕杩欑被涓滆タ鍐欒繘鏂囩珷鎴栬€呮彁浜よ繘浠撳簱銆俙deploy/` 閭ｄ釜鐩綍锛坣ginx 閰嶇疆鍜岄儴缃查挬瀛愶級宸茬粡璺熺潃 ECS 涓€璧锋病鐢ㄤ簡锛屼篃浠?git 鍘嗗彶閲屽墧鎺変簡鈥斺€旂湡瑕佹壘鍥炶繖濂楁€濊矾锛屽幓鐪嬨€婅繖涓崥瀹㈡槸鎬庝箞璺戣捣鏉ョ殑銆嬶紝閭ｈ竟鍙鍘熺悊锛屼笉甯﹀彲杩炴帴鐨勭粏鑺傘€?
鏀瑰畬鍐呭璁板緱 `git push`銆傛瀯寤轰骇鐗?`dist/` 鍜?`node_modules/` 宸茬粡鍦?`.gitignore` 閲岋紝涓嶈鎻愪氦銆?