# Ewing Airways

The project is now split into a browser-facing `public_html/` app and a PHP `backend/` API.

## Public pages

- `public_html/index.html` — landing page
- `public_html/book.html` — multi-step booking request flow
- `public_html/destinations.html` — routes and recommendations
- `public_html/status.html` — flight watch map and searchable flight board
- `public_html/experience.html` — cabin and service experience
- `public_html/support.html` — support form and FAQ
- `public_html/fleet.html` — aircraft comparison and seat selection

The destinations directory is data-driven and currently includes Nigeria’s 36 states plus FCT, all 50 US states, and first-level regions for Ghana, Kenya, South Africa, Egypt, Canada, Brazil, France, Germany, the UAE, and India.

## Local setup

1. Copy `backend/.env.example` to `backend/.env` and set the MySQL credentials.
2. Run `backend/schema.sql` in MySQL/phpMyAdmin.
3. Open `public_html/index.html` through Apache, or point the Apache document root at `public_html/`.
4. Keep the `images/` folder one level above `public_html/`, as currently structured.

The frontend works in demo mode without the database. Once PHP and MySQL are available, enquiries are stored centrally and flight search reads from the `flights` table. GitHub can host the source and static frontend, but PHP/MySQL must be deployed to a PHP-capable host for the backend endpoints to work.
