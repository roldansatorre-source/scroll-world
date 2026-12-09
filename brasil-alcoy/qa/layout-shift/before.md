# Layout shifts: before

| Page | Width | CLS on load | Shifts | Moved an interactive element | After input |
| --- | --- | --- | --- | --- | --- |
| /index.html | mobile | 0.0028 | 1 | 0 | 0 |
| /index.html | desktop | 0.0061 | 2 | 1 | 0 |
| copy-phone | mobile | 0.0028 | 1 | 0 | 0 |
| copy-phone | desktop | 0.0061 | 2 | 1 | 0 |

## /index.html (mobile)

Route `/index.html` · video `index-html-mobile.webm`

- **3860ms**, score 0.0028 (load)
  - `div.wrap > div.hero-text.hero__in > p.hero__sign` (24,701 342×132) → (24,691 342×132)
  - `div.hero-text.hero__in > div > h1#hero-h` (24,81 342×83) → (24,77 342×83)

## /index.html (desktop)

Route `/index.html` · video `index-html-desktop.webm`

- **3689ms**, score 0.0003 (load, moved an interactive element)
  - `div.hero-text.hero__in > div > p.hero__lead` (120,263 530×59) → (120,260 504×59)
  - `div.wrap.nav__bar > div.nav__actions > a.btn.btn--primary` (1163,12 157×48) → (1174,12 146×48)
  - `div.wrap.nav__bar > nav.nav__links > div.nav__item` (257,0 92×71) → (250,0 87×71)
  - `div.wrap.nav__bar > nav.nav__links > div.nav__item` (175,0 77×71) → (171,0 75×71)

- **3787ms**, score 0.0058 (load)
  - `div.wrap > div.hero-text.hero__in > p.hero__sign` (120,566 1200×303) → (120,543 1200×303)
  - `div.hero-text.hero__in > div > h1#hero-h` (120,111 588×135) → (120,106 564×135)

## copy-phone (mobile)

Route `/index.html` · video `copy-phone-mobile.webm`

**Error:** locator.click: Timeout 30000ms exceeded.

- **3882ms**, score 0.0028 (load)
  - `div.wrap > div.hero-text.hero__in > p.hero__sign` (24,701 342×132) → (24,691 342×132)
  - `div.hero-text.hero__in > div > h1#hero-h` (24,81 342×83) → (24,77 342×83)

## copy-phone (desktop)

Route `/index.html` · video `copy-phone-desktop.webm`

- **3710ms**, score 0.0003 (load, moved an interactive element)
  - `div.hero-text.hero__in > div > p.hero__lead` (120,263 530×59) → (120,260 504×59)
  - `div.wrap.nav__bar > div.nav__actions > a.btn.btn--primary` (1163,12 157×48) → (1174,12 146×48)
  - `div.wrap.nav__bar > nav.nav__links > div.nav__item` (257,0 92×71) → (250,0 87×71)
  - `div.wrap.nav__bar > nav.nav__links > div.nav__item` (175,0 77×71) → (171,0 75×71)

- **3806ms**, score 0.0058 (load)
  - `div.wrap > div.hero-text.hero__in > p.hero__sign` (120,566 1200×303) → (120,543 1200×303)
  - `div.hero-text.hero__in > div > h1#hero-h` (120,111 588×135) → (120,106 564×135)
