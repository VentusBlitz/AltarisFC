<div align="center">

# ALTARIS FC

### The Club Database

A custom football club website for managing the Altaris FC squad and tracking player performance across EA SPORTS FC editions.

**[View Repository](https://github.com/VentusBlitz/AltarisFC)**

</div>

---

## Overview

Altaris FC is a lightweight, browser-based club database built with HTML, CSS and vanilla JavaScript. It brings the club's player directory and performance statistics together in one interface, with a dark cyberpunk-inspired visual identity.

The website currently includes a login page, a searchable squad directory and a statistics dashboard for different game editions.

## Features

### Squad directory
- Browse players grouped by position: Goalkeepers, Defenders, Midfielders and Forwards.
- Search the squad by player name, role, position or country.
- Display player portraits, roles and national flags.
- Use a default portrait when a player image is not supplied.

### Club statistics
- Switch between the FC 26 and FC 27 datasets.
- Track goals, assists and total goal contributions.
- Sort the table by player name or any of the statistical columns.
- Show an empty-state message when an edition has no statistics entered yet.

### User interface
- Dark, neon-accented cyberpunk styling.
- Dedicated login and club database views.
- Responsive layout designed for different screen sizes.
- Separate stylesheets for the login and main database experience.

## Tech stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure and content |
| CSS3 | Layout, responsive styling and visual design |
| Vanilla JavaScript | Login flow, squad rendering, search and statistics |
| Browser Storage & Web Crypto API | Session state and password-hash verification |

No frontend framework, package manager or build step is currently required.

## Project structure

```text
AltarisFC/
├── assets/
│   ├── flags/              # Country and territory flag images
│   └── images/             # Club branding and player portraits
├── countries.js            # Country codes, names and flag paths
├── hash-tool.html          # Utility for generating login hashes
├── index.html              # Login page
├── main.html               # Squad and statistics dashboard
├── players.js              # Squad player data
├── script.js               # Login validation
├── style_main.css          # Main dashboard styles
└── styles.css              # Additional/base styles
```

## Running locally

1. Clone or download this repository.
   ```bash
   git clone https://github.com/VentusBlitz/AltarisFC.git
   ```
2. Open the project folder.
3. Serve the folder using a local web server.
4. Visit `index.html` in your browser.

A local server is recommended because the login flow uses the Web Crypto API, which requires a secure context. HTTPS hosting, such as GitHub Pages, also provides a secure context.

## Updating the club database

### Adding or editing players

Edit the `players` array in `players.js`.

Each player entry supports these fields:

```js
{
  name: "Player Name",
  position: "Midfielders",
  country: "es",
  role: "Central Midfielder",
  image: "assets/images/player-name.jpg"
}
```

- `name` — player display name.
- `position` — `Goalkeepers`, `Defenders`, `Midfielders` or `Forwards`.
- `country` — country code defined in `countries.js`.
- `role` — optional position/role displayed below the player's name.
- `image` — optional image path. If omitted, the default player placeholder is used.

Add player portraits to `assets/images/` and use their relative paths in `players.js`. Country flags are referenced from `assets/flags/` through `countries.js`.

### Updating statistics

The `statsData` object is currently defined in the statistics section of `main.html`.

Each edition contains an array of player records:

```js
{
  name: "Player Name",
  goals: 10,
  assists: 5
}
```

Goal contributions are calculated automatically as:

```text
Goal Contributions = Goals + Assists
```

Add or update records under `FC26` or `FC27`. The FC 27 dataset is currently empty until statistics are added.

## Login notes

The login page is `index.html`; its validation logic is in `script.js`. The current implementation compares a PBKDF2-derived hash and stores a session flag in `sessionStorage`. The `hash-tool.html` utility is provided to generate a replacement hash when changing the configured credentials.

**Security note:** this is a client-side login gate, not production-grade authentication. The verification code and hash are delivered to the browser, and the main page's access check relies on browser-controlled session storage. Do not use it to protect confidential information or sensitive data. A real deployment requiring access control should use server-side authentication and authorization.

## Deployment

The project is made of static files and can be hosted on any static web hosting service. Keep the folder structure intact when deploying so that the HTML, stylesheets, JavaScript files and assets can resolve their relative paths.

If using GitHub Pages, enable Pages for the repository's deployment branch in the repository settings and open the published site URL.

## Project status

Altaris FC is an evolving personal project. Features, player records and statistics may change as the club database develops.

## Credits

Created and maintained by **[VentusBlitz](https://github.com/VentusBlitz)**.

---

<div align="center">

**ALTARIS FC** · CLUB DATABASE

</div>
