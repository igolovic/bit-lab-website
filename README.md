# BIT-LAB Website

A minimal, bilingual, single-page website for BIT-LAB. It uses HTML, CSS, vanilla JavaScript, and JSON. There is no build step or external frontend dependency.

## Project structure

- `index.html` — shared page structure and section links.
- `content/hr.json` and `content/en.json` — Croatian and English text with matching keys.
- `css/styles.css` — responsive, neutral styling and central CSS variables.
- `js/main.js` — page startup, navigation, contact link, and copyright year.
- `js/language.js` — fetches translations, updates the page, and remembers the chosen language.
- `js/chatbot.js` — chat input, message display, validation, waiting state, and future backend request.
- `js/config.js` — public settings for the contact email and future chatbot backend URL.
- `images/` — future image assets.
- `PROJECT_SPECIFICATION.md` — approved functional requirements.

## Run the website locally

JSON files are loaded with the browser Fetch API, so open the site through a local web server rather than opening `index.html` directly.

1. Open PowerShell in this project folder.
2. Run:

   ```powershell
   python -m http.server 8000
   ```

3. Visit <http://localhost:8000> in your browser.
4. Stop the server by pressing `Ctrl+C` in PowerShell.

If the `python` command is not recognized, install Python or use another local static HTTP server.

## Change the website text

Edit `content/hr.json` for Croatian or `content/en.json` for English. Keep the same property names and structure in both files; only the text values should differ. The language selector loads the chosen JSON file without reloading the page. Croatian is the default, and the selected language is remembered in the browser when local storage is available.

For repeated content such as services and process steps, edit the corresponding arrays in both JSON files. The JavaScript creates the page elements from these values using text content, so text is not interpreted as HTML.

## Configure the contact email

Edit `contactEmail` in `js/config.js` after BIT-LAB approves a public business email address. Until one is configured, the email button stays hidden and the page explains that the address is not set. This setting is public because all frontend files are downloaded by visitors.

## Chatbot frontend and future backend

The chat interface is only a frontend. With `chatbotBackendUrl` empty in `js/config.js`, it displays the visitor's message and explains that the demonstration is not available. It does not generate a sample assistant answer or contact an AI service.

When a Python/FastAPI backend is built and approved, set its public HTTPS endpoint in `chatbotBackendUrl`. The current frontend expects a `POST` request with JSON `{ "message": "..." }` and a JSON response containing a string property named `reply`. Do not put an API key, password, token, or other secret in `config.js`; private credentials belong on the backend. The backend will need to allow requests from the deployed website origin.

## Publish with GitHub Pages

This project is a static website and can be served by GitHub Pages without a build command:

1. Commit and push the project to a GitHub repository.
2. In that repository, open **Settings → Pages**.
3. Under the build and deployment settings, choose deployment from a branch, select the branch containing the website, and choose the repository root (`/`) as the folder.
4. Save the settings and open the URL GitHub Pages provides.

The site uses relative paths for its CSS, JavaScript, and JSON files, which supports the usual GitHub Pages project URL. The Python chatbot backend is a separate future service; GitHub Pages does not run Python applications.
