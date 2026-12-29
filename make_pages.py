"""Writes the inner page shells (same head, different name): python3 make_pages.py"""
PAGES=dict(hotels='Hotels',hotel='Hotel',flights='Flights',packages='Packages',package='Package',cruises='Cruises',visa='Visas',offers='Offers',review='Review your flight',checkout='Checkout',confirmed='Booking confirmed',trips='My bookings',wishlist='Wishlist',signin='Sign in',account='Profile',help='Help')
for k,t in PAGES.items():
    open(k+'.html','w').write(f'''<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<title>{t} | Tjwaal</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<link rel="icon" href="assets/logo.svg">
<link rel="stylesheet" href="assets/taji.css">
<link rel="stylesheet" href="site.css">
</head>
<body data-page="{k}">
<header></header>
<main></main>
<footer></footer>
<script src="assets/data.js"></script>
<script src="assets/lenis.min.js"></script>
<script src="hotels.js"></script>
<script src="core.js"></script>
<script src="pickers.js"></script>
<script src="stays.js"></script>
<script src="flights.js"></script>
<script src="book.js"></script>
<script src="more.js"></script>
<script src="askread.js"></script>
<script src="ask.js"></script>
<script src="start.js"></script>
</body>
</html>
''')
