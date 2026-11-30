# ROXY VIDEO & DVD — Retro Collector's DVD Storefront

A retro late-1990s boutique DVD e-commerce storefront showcasing **20 iconic collector's edition movies** on physical disc—crafted with zero frontend framework dependencies, bespoke retro poster art for every film, 3D Amaray DVD packaging, an interactive walnut spine rack, a Trinitron CRT DVD player deck, and a vintage thermal-paper receipt checkout experience.

---

## Screenshots

### Hero & 3D Vault Spotlight
![Hero & Vault Spotlight](screenshots/01-hero-spotlight.png)

### The 20-Film Collector's Shelf (Cases View)
![20-Film Collector's Shelf](screenshots/02-collection-shelf.png)

### Video Store Walnut Spine Rack View
![Walnut Spine Rack View](screenshots/03-spine-rack.png)

### 3D DVD Case Inspector — Flipped Back Cover & Specs
![3D DVD Case Inspector Back Cover](screenshots/04-case-inspector-back.png)

### Thermal Paper Receipt Shopping Bag & Promo Stacking
![Thermal Receipt Shopping Bag](screenshots/05-thermal-receipt-cart.png)

### Interactive Trinitron CRT & Retro DVD Player Deck
![Interactive CRT & DVD Player Deck](screenshots/06-crt-dvd-deck.png)

---

## Key Features

- **20 Famous Movies with Bespoke Retro Poster Art (`RX-001`–`RX-020`)** — Every film has a hand-crafted retro SVG poster inside a glossy physical Amaray DVD keep-case with a peeking rainbow-diffraction optical disc on hover.
- **Two Shelf Browsing Modes** — Toggle seamlessly between **Cases Grid** view and an interactive **Walnut Spine Rack** view featuring all 20 color-coded vertical DVD spines.
- **3D Front ↔ Back Case Flip Inspector** — Inspect any edition to flip the physical DVD case 180° and read the authentic retro back jacket, MPAA rating box, technical audio/video table, clerk notes, special features, and UPC barcode.
- **Live Search, Genre Pills, Decade/Edition Filters & Sorting** — Instant search across titles, directors, cast, and release years, plus sorting by catalog number, release year, price, and IMDb rating.
- **Retro Thermal Paper Receipt Cart & Counter Checkout** — Persistent `localStorage` shopping bag with automatic **3+ DVDs = 15% Bundle Discount**, free insured Media Mail shipping over `$50`, stackable promo codes (`RETRO10` for 10% off, `ROXY99` for 15% off), and stamped `PAID · ARCHIVE RESERVED` order confirmation.
- **Interactive Trinitron CRT + DVD Deck & Staff Spin Randomizer** — Cycle through all 20 discs on a glowing scanline CRT monitor with a live timecode clock, or spin the Clerk's Shelf Spinner when you can't decide what to watch.

---

## The 20-Film Collection

| Cat. # | Movie | Year | Director | Edition | Price |
| :--- | :--- | :---: | :--- | :--- | ---: |
| `RX-001` | **The Godfather** | 1972 | Francis Ford Coppola | 2-Disc Collector's Edition | `$24.99` |
| `RX-002` | **Pulp Fiction** | 1994 | Quentin Tarantino | 2-Disc Collector's Edition | `$19.99` |
| `RX-003` | **The Shawshank Redemption** | 1994 | Frank Darabont | 10th Anniversary 2-Disc Edition | `$18.99` |
| `RX-004` | **The Matrix** | 1999 | The Wachowskis | Original 1999 Snapper Case Edition | `$21.99` |
| `RX-005` | **Jurassic Park** | 1993 | Steven Spielberg | Collector's Edition DTS | `$19.99` |
| `RX-006` | **Back to the Future** | 1985 | Robert Zemeckis | Widescreen Collector's Edition | `$18.99` |
| `RX-007` | **Blade Runner** | 1982 | Ridley Scott | Director's Cut · Archival Edition | `$26.99` |
| `RX-008` | **2001: A Space Odyssey** | 1968 | Stanley Kubrick | 2-Disc Special Remastered Edition | `$24.99` |
| `RX-009` | **Star Wars: Episode IV – A New Hope** | 1977 | George Lucas | 2-Disc Limited Edition (Incl. 1977 Cut) | `$22.99` |
| `RX-010` | **The Dark Knight** | 2008 | Christopher Nolan | 2-Disc Special Edition | `$19.99` |
| `RX-011` | **Fight Club** | 1999 | David Fincher | 2-Disc Kraft-Paper Digipak Edition | `$22.99` |
| `RX-012` | **Goodfellas** | 1990 | Martin Scorsese | Two-Disc Special Edition | `$19.99` |
| `RX-013` | **Spirited Away** | 2001 | Hayao Miyazaki | 2-Disc Studio Ghibli Collector's Edition | `$25.99` |
| `RX-014` | **Alien** | 1979 | Ridley Scott | 2-Disc Director's Cut & 1979 Theatrical | `$21.99` |
| `RX-015` | **The Shining** | 1980 | Stanley Kubrick | 2-Disc Special Edition | `$20.99` |
| `RX-016` | **Taxi Driver** | 1976 | Martin Scorsese | 2-Disc 30th Anniversary Collector's Edition | `$23.99` |
| `RX-017` | **Forrest Gump** | 1994 | Robert Zemeckis | 2-Disc Special Collector's Edition | `$17.99` |
| `RX-018` | **The Lord of the Rings: The Fellowship of the Ring** | 2001 | Peter Jackson | 4-Disc Platinum Extended Edition | `$29.99` |
| `RX-019` | **Jaws** | 1975 | Steven Spielberg | 25th Anniversary Collector's Edition | `$18.99` |
| `RX-020` | **Casablanca** | 1942 | Michael Curtiz | 2-Disc Archival Restoration Edition | `$22.99` |

---

## Running Locally

Zero npm dependencies required—just run the included Node.js static server:

```bash
node server.mjs
```

Then open [http://localhost:4173](http://localhost:4173) in your browser.

---

## Tech Stack

- **HTML5 / CSS3 / Vanilla ES Modules** — No frameworks or build step required
- **Inline Retro SVG Illustration System** (`js/artwork.js`) — 20 bespoke collector's cover compositions + UPC barcode renderer
- **Node.js HTTP Static Server** (`server.mjs`) — Proper ES module MIME types out of the box
