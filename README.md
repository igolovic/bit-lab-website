# BIT-LAB Website

A bilingual static website for BIT-LAB. It uses HTML, CSS, vanilla JavaScript, and JSON. The Croatian and English versions have separate URLs and use the same styles, scripts, and image assets. Both pages support light and dark themes. There is no build step, frontend framework, external font service, or analytics dependency.

## Project structure

- `index.html` — Croatian homepage at `/`, with Croatian page metadata and the shared page structure.
- `en/index.html` — English homepage at `/en/`, using the same page structure and shared assets.
- `content/hr.json` and `content/en.json` — Croatian and English text, SEO title/description, and language-specific image paths.
- `css/styles.css` — responsive light and dark themes, typography, and central CSS variables.
- `js/main.js` — page startup, navigation, theme selection, contact link, and copyright year.
- `js/language.js` — loads the JSON file for the current page language, updates page text and metadata, selects the matching hero image, and resolves site-root asset paths.
- `js/chatbot.js` — chat input, message display, validation, waiting state, and future backend request.
- `js/config.js` — public settings for the contact email and future chatbot backend URL.
- `images/` — cat and Croatian/English bottle illustrations for both themes, plus favicon files.
- `robots.txt` — allows search crawlers to access the site. No sitemap URL is listed until the production URL is known.
- `PROJECT_SPECIFICATION.md` — approved functional requirements.

## Run the website locally

JSON files are loaded with the browser Fetch API, so open the site through a local web server rather than opening `index.html` directly.

1. Open PowerShell in this project folder.
2. Run:

   ```powershell
   python -m http.server 8000
   ```

3. Visit <http://localhost:8000/> for Croatian or <http://localhost:8000/en/> for English.
4. Stop the server by pressing `Ctrl+C` in PowerShell.

If the `python` command is not recognized, install Python or use another local static HTTP server.

## Change the website text

Edit `content/hr.json` for Croatian or `content/en.json` for English. Keep the same property names and structure in both files; only the text values should differ. Each URL loads its matching JSON file. The HR and EN links navigate directly to `/` and `/en/`, so the address and page language stay in sync. Theme preference is shared between the two pages through local storage; language is determined by the URL and does not override the selected theme. The page title, meta description, and Open Graph title/description follow the page language.

For repeated content such as services and process steps, edit the corresponding arrays in both JSON files. The JavaScript creates the page elements from these values using text content, so text is not interpreted as HTML.

## Configure the contact email

Edit `contactEmail` in `js/config.js` after BIT-LAB approves a public business email address. Until one is configured, the email button stays hidden and the page explains that the address is not set. This setting is public because all frontend files are downloaded by visitors.

## Chatbot frontend and future backend

The chat interface is only a frontend. With `chatbotBackendUrl` empty in `js/config.js`, it displays the visitor's message and explains that the demonstration is not available. It does not generate a sample assistant answer or contact an AI service.

When a Python/FastAPI backend is built and approved, set its public HTTPS endpoint in `chatbotBackendUrl`. The current frontend expects a `POST` request with JSON `{ "message": "..." }` and a JSON response containing a string property named `reply`. Do not put an API key, password, token, or other secret in `config.js`; private credentials belong on the backend. The backend will need to allow requests from the deployed website origin.

## Search and sharing metadata

Each page has language-specific title and description metadata, Open Graph locale and alternate locale, and reciprocal Croatian/English `hreflang` references. The `hreflang` URLs are resolved from the current site origin at runtime, so no production domain is hard-coded. Canonical URLs, `og:url`, and a sitemap remain unconfigured until the production domain and final public URLs are confirmed. `robots.txt` allows crawling and does not advertise an unknown sitemap URL.

The favicon uses a “B” monogram from the existing BIT-LAB wordmark and purple palette. The site has SVG, 32-pixel PNG, and Apple touch icon variants.

## Publish with GitHub Pages

This project is a static website and can be served by GitHub Pages without a build command:

1. Commit and push the project to a GitHub repository.
2. In that repository, open **Settings → Pages**.
3. Under the build and deployment settings, choose deployment from a branch, select the branch containing the website, and choose the repository root (`/`) as the folder.
4. Save the settings and open the URL GitHub Pages provides.

The HTML pages use relative CSS and JavaScript links. The `data-site-root` value in each page lets the shared JavaScript resolve JSON and image paths from the project root. This supports both a local server and a GitHub Pages project path such as `https://igolovic.github.io/bit-lab-website/`; the English page uses `../` to reach the same project root. Before publication, confirm the repository visibility and publishing source, then use the actual published URL to configure canonical and social sharing URLs. GitHub Pages can publish from a branch and folder or a GitHub Actions workflow. The Python chatbot backend is a separate future service; GitHub Pages does not run Python applications.
