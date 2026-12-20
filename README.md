# BIT-LAB Website

A bilingual, single-page website for BIT-LAB. It uses HTML, CSS, vanilla JavaScript, and JSON. The page supports light and dark themes. There is no build step, frontend framework, external font service, or analytics dependency.

## Project structure

- `index.html` — shared page structure, page metadata, favicon links, and section links.
- `content/hr.json` and `content/en.json` — Croatian and English text, SEO title/description, and language-specific image paths.
- `css/styles.css` — responsive light and dark themes, typography, and central CSS variables.
- `js/main.js` — page startup, navigation, theme selection, contact link, and copyright year.
- `js/language.js` — fetches translations, updates page text and metadata, selects the matching hero image, and remembers the chosen language.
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

3. Visit <http://localhost:8000> in your browser.
4. Stop the server by pressing `Ctrl+C` in PowerShell.

If the `python` command is not recognized, install Python or use another local static HTTP server.

## Change the website text

Edit `content/hr.json` for Croatian or `content/en.json` for English. Keep the same property names and structure in both files; only the text values should differ. The language selector loads the chosen JSON file without reloading the page. Croatian is the default, and the selected language is remembered in the browser when local storage is available. The page title, meta description, and Open Graph title/description also follow the selected language.

For repeated content such as services and process steps, edit the corresponding arrays in both JSON files. The JavaScript creates the page elements from these values using text content, so text is not interpreted as HTML.

## Configure the contact email

Edit `contactEmail` in `js/config.js` after BIT-LAB approves a public business email address. Until one is configured, the email button stays hidden and the page explains that the address is not set. This setting is public because all frontend files are downloaded by visitors.

## Chatbot frontend and future backend

The chat interface is only a frontend. With `chatbotBackendUrl` empty in `js/config.js`, it displays the visitor's message and explains that the demonstration is not available. It does not generate a sample assistant answer or contact an AI service.

When a Python/FastAPI backend is built and approved, set its public HTTPS endpoint in `chatbotBackendUrl`. The current frontend expects a `POST` request with JSON `{ "message": "..." }` and a JSON response containing a string property named `reply`. Do not put an API key, password, token, or other secret in `config.js`; private credentials belong on the backend. The backend will need to allow requests from the deployed website origin.

## Search and sharing metadata

The page has language-specific title and description metadata and Open Graph type, site name, title, and description. It has no canonical URL, absolute Open Graph URL/image, `hreflang` alternatives, or sitemap yet because those require the final public domain and stable language URLs. `robots.txt` currently allows crawling and does not advertise an unknown sitemap URL.

The favicon uses a “B” monogram from the existing BIT-LAB wordmark and purple palette. The site has SVG, 32-pixel PNG, and Apple touch icon variants.

## Publish with GitHub Pages

This project is a static website and can be served by GitHub Pages without a build command:

1. Commit and push the project to a GitHub repository.
2. In that repository, open **Settings → Pages**.
3. Under the build and deployment settings, choose deployment from a branch, select the branch containing the website, and choose the repository root (`/`) as the folder.
4. Save the settings and open the URL GitHub Pages provides.

The site uses relative paths for its CSS, JavaScript, JSON, and image files, which supports a GitHub Pages project URL. Before publication, confirm the repository visibility and publishing source, then use the actual published URL to complete canonical, social sharing, and sitemap metadata. GitHub Pages can publish from a branch and folder or a GitHub Actions workflow. The Python chatbot backend is a separate future service; GitHub Pages does not run Python applications.
