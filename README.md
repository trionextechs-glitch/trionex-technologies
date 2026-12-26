# TRIONEX Technologies website

A responsive static website built with HTML, CSS and vanilla JavaScript. No Node.js, build step, database or paid service is required to preview it.

## Open in Visual Studio Code

1. Extract `TRIONEX-TECHNOLOGIES.zip`.
2. Open VS Code.
3. Select **File → Open Folder**.
4. Select the extracted `TRIONEX-TECHNOLOGIES` folder.
5. Open `index.html`.

## Run the website

### Option A — simplest
Open `index.html` in your browser.

### Option B — local development server (recommended)
Open the VS Code terminal (**Terminal → New Terminal**) and run:

```powershell
python -m http.server 5500
```

Then open this address in your browser:

`http://localhost:5500`

Press `Ctrl + C` in the terminal to stop the server.

## Before publishing

Open `js/config.js` and replace:
- `YOUR_EMAIL_ADDRESS` with the company's real contact email.
- `YOUR_WHATSAPP_NUMBER` with the WhatsApp number (international format, digits only).

The current contact button becomes a working email link once the email is configured. No form submissions are sent to a server.

## Project structure

```text
TRIONEX-TECHNOLOGIES/
├── index.html
├── README.md
├── assets/
│   └── favicon.svg
├── css/
│   └── styles.css
└── js/
    ├── config.js
    └── main.js
```

## Important notes

- The TRIONEX wordmark is text/CSS-based, not a final registered logo.
- The team section uses first names and draft role descriptions; confirm/edit them before publishing.
- The City of Power entry is presented as a concept in development.
- Google Fonts are loaded online; system fonts are used as fallbacks.
