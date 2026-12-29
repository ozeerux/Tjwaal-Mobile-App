# Tjwaal website

Landing page for Tjwaal, in English and Arabic. Design prototype: prices, ratings and availability are samples.

- Live: https://ozeerux.github.io/Tjwaal-Mobile-App/
- Pages: home, hotels, hotel, flights, packages, package, cruises, visa, offers, checkout, confirmed, trips, wishlist, signin, account, help.
- Run it with `python3 -m http.server` and open http://localhost:8000. There is no build step.
- `assets/lenis.min.js` is the smooth scroll library (MIT), same settings as ozeerux.github.io.
- `pickers.js` is our own lists, calendar and steppers, used by every field.
- `core.js` holds the header, footer, search card, language and Taji. `stays.js`, `flights.js`, `book.js` and `more.js` draw the pages; `home.js` runs the home page; `site.css` is the design system. `make_pages.py` rewrites the page shells.
- Bookings, sign-in and wishlist stay in the browser. Nothing is sent or charged.
- `python3 test.py` books a hotel, a flight, a package, a cruise and a visa in both languages (needs Playwright and Chrome).

`hotels.js` adds more hotels per city. Names, districts and photos follow Tjwaal's own city pages (photos load from irix.tjwaal.com, with a local backup photo); prices, ratings and facilities are sample data. The map uses OpenStreetMap tiles.

Flight bookings go Choose, Review (`review.html`), Details and payment, Confirmed. The other bookings skip the review step.

**Ask Taji** (`ask.js`, `askread.js`) is the assistant in the corner of every page. `askread.js` understands the message with rules (same code as the mobile app), `ask.js` answers with the site's own data. There is no AI service behind it yet. To connect one, call a language model from a server and return the same fields as `askRead()`; never put the key in this repo. It never books, pays or cancels.
