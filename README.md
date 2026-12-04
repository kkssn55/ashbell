# Ashbell: The Endless Roll — official site

The promo page for **Ashbell: The Endless Roll** (애쉬벨: 디 엔드리스 롤), a dark-fantasy
dice roguelike by Studio Ashbell. Static single page — no build step, no dependencies.

Live: https://kkssn55.github.io/ashbell/

## What is here

    index.html            the whole page (EN default, KO toggle)
    assets/css/style.css  layout and theme
    assets/js/dice.js     the dodecahedron (d12) renderer, scroll engine, embers
    assets/js/site.js     language toggle, nav, hero roster, trailer, reveal
    assets/img/           web-sized art (sources live in work/ashbell, not here)
    assets/img/heroes/    the nine hero portraits: <name>.webp (878w) and
                          <name>-360.webp (roster thumbnails)
    robots.txt, sitemap.xml
    tools/build_assets.py regenerates assets/img from the source art

## The dice

`assets/js/dice.js` builds a real dodecahedron (20 vertices, 12 pentagonal faces),
projects it with a perspective camera, sorts the faces back to front, shades each one
against a fixed light, and prints its number. It is drawn twice:

- **hero** — one die that tumbles as the page scrolls,
- **the roll section** — a sticky two-dice scene: scroll progress turns the dice and
  the face nearest the camera is read out as `Fate n`; three captions fade in and out
  with progress.

`prefers-reduced-motion` freezes the dice at a fixed angle.

## The hero roster

`#heroes` is a selector, not a wall of cards: nine portraits are stacked in the
stage, and the roster on the right switches which one is shown together with its
class, name and story line. Names, classes and story text come from the build
itself (`HEROES` / `HERO_STORY` in the demo): sword Serin, berserk Sigrid,
hex Noel, rogue Renka, saint Lucia, healer Elin, glitch Errata, exile Isel,
gambler Camilla.
On phones the stage becomes a portrait with its copy underneath and the roster a
horizontal strip.

## Language

Every translatable node carries `data-ko`; the English text is the markup itself and is
stashed in `data-en` on first switch. Default is English. The choice persists in
`localStorage` (`ashbell-lang`).

## Search

`<title>`, description, Open Graph, Twitter card, and Schema.org `VideoGame` JSON-LD are
in `index.html`; `robots.txt` and `sitemap.xml` sit at the root.

After deploying a new domain or URL, submit the site in
[Google Search Console](https://search.google.com/search-console) and
[네이버 서치어드바이저](https://searchadvisor.naver.com/). Both ask for a verification
token: paste it into the commented `<meta>` tags in the `<head>` (or upload the HTML
verification file they give you).

## Art

All art is the studio's own: the key art (the Korean logo area of the source file is
replaced with a star field so the artwork can sit behind HTML text in either language)
and four character concept-art pieces. In-game art is pixel art; the portraits are
labelled concept art on the page.

## Local preview

    python3 -m http.server 8080

then open http://localhost:8080/.
