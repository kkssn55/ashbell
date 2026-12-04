# Ashbell: The Endless Roll — official site

The promo site for **Ashbell: The Endless Roll** (애쉬벨: 디 엔드리스 롤), a dark-fantasy
dice roguelike by Studio Ashbell. Static single page — no build step, no dependencies.

Live: https://studioashbell.com/ashbell/

## What is here

    index.html            the whole page: five views, EN default, KO toggle
    assets/css/style.css  layout and theme
    assets/js/app.js      hash routing, language toggle, hero / boss / floor pickers, trailer
    assets/img/           web-sized art (sources live in work/ashbell, not here)
    assets/img/ashbell-header.svg, favicon.svg, favicon-64.png, apple-touch-icon.png
                          the official web logo kit: the header lockup and the icons
    assets/img/ashbell-title.svg
                          the title lockup from the same kit, kept for social and press use
    assets/img/heroes/    the nine hero portraits: <name>.webp (878w) and -360.webp thumbnails
                          (the ninth is hidden.webp — the real art darkened and blurred past recognition)
    assets/img/boss/      boss key art in 4:5 plus a 260px thumbnail each
    assets/img/floor/     the floor illustrations
    assets/img/mob/       in-game enemy sprites: one five-frame sheet each
    assets/img/vfx/       in-game combat VFX sprite strips (six frames each)
    robots.txt, sitemap.xml
    tools/build_art.py    regenerates assets/img/{boss,floor,mob,vfx} from the build art

## Views

One screen per view on a desktop; the top navigation and the phone tab bar switch
between them by URL hash, so back/forward and shared links work.

| hash | view |
| --- | --- |
| `#overview` | key art, title, CTAs, and four cards into the other views |
| `#heroes` | nine hero portraits with the official class and one-line role (the ninth shown as ???) |
| `#enemies` | eight bosses (key art + in-game battle sprite), the fourteen-boss roster, and the bestiary strip |
| `#world` | the three rules of the roll, four floor illustrations, four combat VFX sprites, and the six zones |
| `#play` | the trailer, the free demo and TestFlight CTAs, store links, press and studio details |

Hero names, classes, the nine one-line roles, the boss names, the zone names and the
world copy are the official KO/EN text. The site makes no claim that the art is
hand-made; the copy says only what is true — six zones, thirty floors, and an effect
of its own for every skill.

`assets/js/app.js` reads the hash, shows that section, marks the matching tab, sets
`document.title` per view and language, and moves focus to the view.

## Art

All art is the studio's own, taken from the current build and resized for the web:
the towerdoor key art and hero portraits as in-game portrait art, boss intro key art,
the floor illustrations, the enemy sprite frames (laid side by side into sheets and
stepped with CSS `background-position`), and the combat VFX strips.

The old canvas dodecahedron renderer (`assets/js/dice.js`) is gone: there is no 3D
dice modelling anywhere on the page.

## Language

Every translatable node carries `data-ko`; the English text is the markup itself and is
stashed in `data-en` on first switch. The page opens in the language the reader's browser
asks for: `?lang=ko` / `?lang=en` wins, then a choice the reader made by hand on an earlier
visit (`localStorage`, `ashbell-lang`), then the system language — a browser whose first
language is Korean (`ko`, `ko-KR`) opens on Korean, every other language on English.
Names that live in the pickers' `data-name` / `data-name-ko` and `data-no` / `data-no-ko`
attributes (bosses, heroes, floors) are rebuilt whenever the language changes.

## Search

`<title>`, description, Open Graph, Twitter card, and Schema.org JSON-LD (`VideoGame`,
`Organization`, `WebSite`) are in `index.html`; `robots.txt` and `sitemap.xml` sit at the root.

The title and description are Korean-led with the English name kept in front, so the page
answers both `애쉬벨` / `애쉬벨 게임` and `Ashbell: The Endless Roll` / `Ashbell dice roguelike`.
`?lang=ko` and `?lang=en` are declared as hreflang alternates with `x-default` on the bare
URL; a small inline script in the head makes each `?lang=` address self-canonical (canonical,
`og:url`, `og:locale`), so the Korean version can be indexed as its own page.

After deploying a new domain or URL, submit the site in
[Google Search Console](https://search.google.com/search-console) and
[네이버 서치어드바이저](https://searchadvisor.naver.com/). Both ask for a verification
token: paste it into the commented `<meta>` tags in the `<head>` (or upload the HTML
verification file they give you).

## Local preview

    python3 -m http.server 8080

then open http://localhost:8080/.
