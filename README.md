# Ashbell: The Endless Roll — official site

The promo site for **Ashbell: The Endless Roll** (애쉬벨: 디 엔드리스 롤), a dark-fantasy
dice roguelike by Studio Ashbell. Static single page — no build step, no dependencies.

Live: https://studioashbell.com/ashbell/

## What is here

    index.html            the whole page: five views, EN default, KO / JA / ZH toggles
    assets/css/style.css  layout and theme
    assets/js/app.js      hash routing, language toggle, hero / boss / floor pickers, trailer
    assets/img/           web-sized art (sources live in work/ashbell, not here)
    assets/img/key/       the 2027 key visual: hero-16x9.webp (1600w) and hero-9x16.webp (1080w)
    assets/img/ashbell-header.svg, favicon.svg, favicon-64.png, apple-touch-icon.png
                          the official web logo kit: the header lockup and the icons
    assets/img/ashbell-title.svg
                          the title lockup from the same kit, kept for social and press use
    assets/img/heroes/    the nine portraits: <name>.webp (1080x1920, resampled from the
                          1530x2720 plate) and -360.webp thumbnails (360x640) for the roster.
                          The ninth is hidden.webp — the real art blurred and darkened past recognition.
    assets/img/boss/      the thirteen drawn bosses, same shape: <name>.webp (1080x1920) and -360.webp
    assets/img/floor/     the floor illustrations
    assets/img/mob/       in-game enemy sprites: one five-frame sheet each
    assets/img/vfx/       in-game combat VFX sprite strips (six frames each)
    robots.txt, sitemap.xml
    tools/build_web_assets.py
                          rebuilds key/, heroes/ and boss/ from the studio art in work/ashbell
                          (the key visuals, the 1530x2720 plates, the masked ninth hero)

## Views

The top navigation and the phone tab bar switch between them by URL hash, so
back/forward and shared links work. The overview opens on a full-height key visual;
the other views are set as an editorial page and scroll.

| hash | view |
| --- | --- |
| `#overview` | the key visual, title, tagline, facts, CTAs (free demo, App Store, Google Play), four cards into the other views, and the in-game screens |
| `#heroes` | nine hero portraits with the official class and one-line role (the ninth shown as ???) |
| `#enemies` | thirteen drawn bosses (dot-art key art + the in-game battle sprite where one is on file), the fourteen-boss roster, and the bestiary strip |
| `#world` | the three rules of the roll, four floor illustrations, four combat VFX sprites, and the six zones |
| `#play` | the trailer, the free demo, App Store and Google Play CTAs, store links, press and studio details |

Hero names, classes, the nine one-line roles, the boss names, the zone names and the
world copy are the official KO/EN text. The site makes no claim that the art is
hand-made; the copy says only what is true — six zones, thirty floors, and an effect
of its own for every skill.

The store row carries both store links as ordinary buttons: the App Store page and
the Google Play page (`https://play.google.com/store/apps/details?id=com.studioashbell.endlessroll`),
each an `<a target="_blank" rel="noopener">` on the `.btn--ghost` plate. The Play
label reads Android · Google Play in the hero and “Android — get it on Google Play”
in `#play`, localized into all four languages. There is no coming-soon plate left.

`assets/js/app.js` reads the hash, shows that section, marks the matching tab, sets
`document.title` per view and language, moves focus to the view, and reveals each
block once as it scrolls up the page (`prefers-reduced-motion` turns that off).

## Art

All art is the studio's own. The hero and boss plates are the 2026-12 pixel-art pass:
the 1530x2720 Gemini plates resampled with Lanczos to 1080x1920 (and 360x640 for the
roster thumbnails), so they stay sharp on a Retina screen instead of a 320p sheet
stretched 4x. Only the in-game sprite sheets and VFX strips keep
`image-rendering: pixelated`. The key visual is the 2027 outdoor-ad artwork (16:9 and
9:16 cuts). The floor illustrations, the enemy sprite sheets (stepped with CSS
`background-position`) and the combat VFX strips are the original game art.

The ninth hero's plate is the real art, blurred and darkened in the build, so the
roster can show a `???` without spoiling who waits in the tower.

The old canvas dodecahedron renderer (`assets/js/dice.js`) is gone: there is no 3D
dice modelling anywhere on the page.

## Language

Four languages, each button named in its own language: **ENG / 한국어 / 日本語 / 中文**,
switched at the top of the page and addressable as
`?lang=en`, `?lang=ko`, `?lang=ja`, `?lang=zh`. Every translatable node carries `data-ko`,
`data-ja` and `data-zh`; the English text is the markup itself and is stashed in `data-en`
on first switch. The page opens in the language the reader's browser asks for: `?lang=`
wins, then a choice the reader made by hand on an earlier visit (`localStorage`,
`ashbell-lang`), then the system language — a Korean, Japanese or Chinese browser opens on
that language, every other language on English.

Japanese and Simplified Chinese use the same official names as the game itself (the
in-game dictionaries `i18n-ja.json` / `i18n-zh.json`, 3,693 keys, extracted from the demo
build): 英雄 · ボス · 遺物 · 試練, the nine heroes, six zones, fourteen bosses (거짓 태양 =
偽りの太陽 / 虚假太阳), 階 / 层 for floors. The site copy is kept in
`work/ashbell/i18n/site-ja-zh.json`.

Names that live in the pickers' `data-name` / `data-name-ko` / `data-name-ja` /
`data-name-zh` and `data-no` / `data-no-ko` / `data-no-ja` / `data-no-zh` attributes
(bosses, heroes, floors) are rebuilt whenever the language changes.

`html[lang="ja"]` and `html[lang="zh-Hans"]` get their own font stacks (Hiragino / Yu
Gothic / Noto Sans JP; PingFang / Songti / Noto Sans SC) and `word-break: normal`, because
the Korean `keep-all` leaves Japanese and Chinese only punctuation as a break point. The
play-free buttons pass the reader's language on to the web demo
(`https://ashbellglobaldemo.vercel.app/?lang=ja` and `?lang=zh`), which reads the same
`?lang=` parameter. The Korean page sends the reader to the game's Myzak page instead
(`https://myzak.ai/p/cmxfejjai0001l908xxth73d5`): the top bar, hero and `#play` buttons
all take their `href` from `setLang()`, so the link follows the language toggle.

## Search

`<title>`, description, Open Graph, Twitter card, and Schema.org JSON-LD (`VideoGame`,
`Organization`, `WebSite`) are in `index.html`; `robots.txt` and `sitemap.xml` sit at the root.

The title and description are Korean-led with the English name kept in front, so the page
answers both `애쉬벨` / `애쉬벨 게임` and `Ashbell: The Endless Roll` / `Ashbell dice roguelike`.
Every language names both markets — `iOS·Android` in the title, App Store and Google Play
in the description — so a snippet or a link card never reads as an iPhone-only game.
`ja` and `zh-Hans` titles and descriptions are set by `app.js` for those versions.
`?lang=ko`, `?lang=en`, `?lang=ja` and `?lang=zh` are declared as hreflang alternates with
`x-default` on the bare URL; a small inline script in the head makes each `?lang=` address
self-canonical (canonical, `og:url`, `og:locale`), so each language version can be indexed
as its own page.

After deploying a new domain or URL, submit the site in
[Google Search Console](https://search.google.com/search-console) and
[네이버 서치어드바이저](https://searchadvisor.naver.com/). Both ask for a verification
token: paste it into the commented `<meta>` tags in the `<head>` (or upload the HTML
verification file they give you).

## Local preview

    python3 -m http.server 8080

then open http://localhost:8080/.
