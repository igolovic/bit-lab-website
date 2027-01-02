# BIT-LAB Website

This README is the single authoritative project specification and beginner development handbook. It describes the website as it exists now, separates verified facts from future work, and replaces the outdated `PROJECT_SPECIFICATION.md`.

## Project goal and business identity

BIT-LAB is a Croatian software development business focused on practical software solutions for business needs. The intended audience is owners and decision-makers in small and medium-sized businesses. The current website explains the services, approach, and experience and provides an inquiry path when an approved business email is configured.

**Official business information**

- **Business name (English rendering):** BIT-LAB, a Croatian computer programming business. The Croatian page retains the official local wording.
- **Address:** `Ulica Vlade Gotovca 28`, `42209 Sračinec`, `Croatia`
- **Public business email:** `team.bit.lab@gmail.com`

BIT-LAB has operated since January 2023. The professional software development experience behind it dates back to 2009. The About content describes experience gained in projects and work environments involving named organizations. Those organizations must not be described as BIT-LAB customers unless that relationship is separately verified and approved; their approved names remain in the language content files.

The site positions BIT-LAB around practical business applications, maintenance and improvement of existing software, connecting business systems, and AI assistants for business documentation. The website must not invent clients, testimonials, results, certifications, contact details, or guarantees about AI accuracy.

## Approved services and content

Croatian is the primary language and English is also published. The two JSON files keep equivalent keys and page structure, with language-specific wording and illustrations. Keep translations accurate and consistent; preserve official business names, organization names, addresses, and technical meaning. Do not add claims or business facts that have not been approved.

| Approved service | Approved English description |
| --- | --- |
| **Custom Software Development** | Development of business applications adapted to your company's requirements and workflows. |
| **Application Maintenance and Improvement** | Maintenance, improvement, and modernization of existing business applications. |
| **AI Assistants for Business** | Practical AI assistants that help businesses access information and documentation more easily. |

The current examples include custom web applications, business process applications, system integration, APIs and data exchange, bug fixes, new features, older-system maintenance, product and technical documentation, internal company information, and frequently asked questions. The PDF/document assistant wording describes the intended service; it does not mean that a live AI service is currently available on this website.

## Page structure and navigation

The site has two static HTML page shells with the same sections and IDs:

1. Header and navigation
2. Hero (`#home`)
3. Services (`#services`)
4. About (`#about`)
5. How we work (`#process`)
6. AI assistant development status (`#ai-assistant`)
7. Contact (`#contact`)
8. Footer with business information and copyright year

- Croatian homepage: `/` in `index.html`.
- English homepage: `/en/` in `en/index.html`.
- Header and footer use the same section links in this order: Home, Services, About, How we work, AI assistant, Contact. Labels come from the matching JSON file.
- HR and EN are direct links between the two pages. Language comes from the page URL and HTML `lang`; switching pages loads the corresponding JSON. There is no saved language preference and language switching is a page navigation.
- The theme preference is independent of language and is saved in `localStorage` under `bitlab-theme`.
- The mobile header keeps the navigation links visible in a vertical list. They are ordinary keyboard-accessible links; there is no menu toggle button or collapsible mobile navigation.

## Visual system, themes, and responsive design

The current design uses a lavender and purple palette, rounded cards and buttons, subtle borders and shadows, and a system font stack. Color values are centralized in CSS custom properties in `css/styles.css`.

| Token | Light theme | Dark theme |
| --- | --- | --- |
| `--color-page` | `#f8f7fb` | `#191522` |
| `--color-surface` | `#f1ecf8` | `#252033` |
| `--color-surface-raised` | `#ffffff` | `#2d273b` |
| `--color-text` | `#302b3b` | `#c9c1d3` |
| `--color-heading` | `#4B2E63` | `#eee5fa` |
| `--color-muted` | `#625d6d` | `#b8afc4` |
| `--color-border` | `#e2d8ef` | `#403650` |
| `--color-accent` | `#7657a8` | `#a987df` |
| `--color-accent-hover` | `#63468f` | `#bd9bf0` |
| `--color-focus` | `#4B2E63` | `#d7c2f7` |

Additional variables cover the header, hero gradients and glow, errors, shadows, spacing, content width, and the system font stack. The first visit follows `prefers-color-scheme`; a manual choice is saved and restored when local storage is available. The website uses no downloaded font files or external font service.

The layout adapts through CSS breakpoints at `52rem`, `40rem`, and `30rem`. The hero and service/process layouts collapse for narrower screens, the mobile header uses the collapsible navigation, and the assistant status notice and footer adapt to small viewports. Reduced-motion preferences are respected. Keep text readable, buttons usable by touch, focus visible, and avoid horizontal overflow.

## Image assets and graphic design handoff

The current files in `images/` are:

- `cat.jpeg` — light-theme header cat (JPEG).
- `cat-dark.png` — dark-theme header cat (PNG).
- `bottle-hr.jpeg` and `bottle-hr-dark.jpeg` — Croatian hero illustration in light and dark themes (JPEG).
- `bottle-en.jpeg` and `bottle-en-dark.jpeg` — English hero illustration in light and dark themes (JPEG).
- `favicon.svg`, `favicon-32.png`, and `apple-touch-icon.png` — site icons.

The two bottle language variants are required because their embedded labels differ. Do not merge them into one image and do not change their language assignment. Light and dark assets are selected by the theme. The header cat is currently static; animated cat GIFs are future design work.

### Graphic designer handoff

Please prepare proposals for:

- A light-theme animated cat GIF and a dark-theme animated cat GIF.
- Transparent backgrounds where technically possible. GIF transparency is palette-based and does not provide partial alpha, so check the edges against both light and dark backgrounds.
- No white halo, matte, unwanted background, or visible fringe in dark mode.
- The same cat character, proportions, visual style, and comparable animation timing/poses in both themes.
- Crisp output at the current header size (about 42 CSS pixels high). A source around twice the rendered height is a useful starting point; preserve the character's aspect ratio and optimize frame count, palette, and file size for desktop and mobile.
- Keep Croatian and English bottle illustrations as separate assets because their labels are language-specific.

Do not overwrite or replace any current asset until the proposal has been reviewed and approved. Deliver candidate files separately for review first. A consistent naming pattern for future approved replacements is `cat-light.gif`, `cat-dark.gif`, `bottle-hr-light.<format>`, `bottle-hr-dark.<format>`, `bottle-en-light.<format>`, and `bottle-en-dark.<format>`. Existing filenames remain unchanged until replacement approval.

## Project structure and file responsibilities

```text
bit-lab-website/
├── index.html
├── en/
│   └── index.html
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   └── main.py
│   ├── .env.example
│   └── requirements.txt
├── content/
│   ├── hr.json
│   └── en.json
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   ├── language.js
│   ├── chatbot.js
│   └── config.js
├── images/
├── README.md
├── .gitignore
└── robots.txt
```

- `index.html` and `en/index.html` — separate Croatian and English page shells. Keep their IDs and section structure aligned. Both use the shared CSS, JavaScript, and image directory.
- `content/hr.json` and `content/en.json` — translated labels, copy, service/process data, page title/description, and language-specific hero image paths. Keep keys equivalent.
- `css/styles.css` — layout, responsive rules, typography, theme variables, focus styles, and visual design. It contains no website behavior.
- `js/main.js` — initializes the theme, responsive navigation, contact state, and copyright year.
- `js/language.js` — loads the JSON selected by the page's `lang`, applies text and metadata, renders repeated content, updates language-specific image sources, and resolves project-root paths.
- `js/chatbot.js` — retains the future chat form behavior and backend request interface; the public page currently shows an in-development status and does not expose a chat form.
- `js/config.js` — public frontend settings. `contactEmail` is set to the approved business address; `chatbotBackendUrl` remains empty.
- `backend/app/main.py` — a local FastAPI scaffold with `GET /health` and `POST /api/chat`. It calls the OpenAI Responses API using the server-side model setting and secret key; it does not store messages or use a database.
- `backend/requirements.txt` — Python packages needed to run the local API.
- `backend/.env.example` — safe example settings. Copy it to `backend/.env` for local work; the real `.env` file is ignored by Git and must never be committed.
- `images/` — current illustrations and site icons; see the asset list above.
- `.gitignore` — excludes common OS files, local environment files, logs, and generated dependency/build folders.
- `robots.txt` — currently permits crawling. No sitemap is listed because production URLs are not configured.
- `README.md` — the sole authoritative specification and development handbook.

The website frontend uses HTML5, CSS, vanilla JavaScript, and JSON. The separate backend uses Python and FastAPI. There is no frontend framework, website build step, database, login, administration panel, or contact form. Google Analytics 4 is installed on both language pages with the Google tag and measurement ID `G-5YFH9G5GQH`; this loads Google's script and sends analytics data. The two HTML files intentionally duplicate a small static page shell; no template engine or build system is needed. The local API is not deployed or connected to the public website yet. Do not add a database or document retrieval system until those are planned and approved.

## Local development

JSON is loaded with `fetch`, so use a local HTTP server rather than opening an HTML file directly.

1. Open PowerShell in the project directory.
2. Start the server:

   ```powershell
   python -m http.server 8000
   ```

3. Open `http://localhost:8000/` for Croatian or `http://localhost:8000/en/` for English.
4. Stop the server with `Ctrl+C`.

Python is only needed for this local static server; it is not part of the website runtime. No dependency installation is required.

## Local API development

The FastAPI backend is separate from the public website and is not connected to the visitor-facing page yet. To run it locally:

1. Create a separate PowerShell window and change to the backend folder:

   ```powershell
   cd backend
   ```

2. Create and activate a Python virtual environment, then install the backend packages:

   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   python -m pip install -r requirements.txt
   ```

3. Copy `.env.example` to `.env` and enter your own OpenAI API key in `.env`. Never put a real key in this README, source code, or Git. The default model is `gpt-6-luna`.
4. Start the API:

   ```powershell
   python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8001
   ```

5. Open `http://127.0.0.1:8001/docs` to view the local API documentation. The website server remains separate on port `8000`.

The API accepts `POST /api/chat` with JSON containing `language` (`hr` or `en`) and `message`. It returns JSON with `reply`. `GET /health` reports whether the API process is running. The OpenAI key is never sent to the browser. The current local CORS setting allows only the two localhost website origins; production origins must be configured before deployment. Do not deploy the public chat endpoint until request limits and spending safeguards are in place.

## Footer release version

The footer on both language pages displays the JavaScript-updated copyright year and a release stamp in this format: `© YYYY BIT-LAB · vYYYYMMDD.NN`. The current release stamp is `v20261226.05`.

The copyright year is filled automatically by JavaScript on each page load. The release stamp is static in both footer lines and this README because GitHub Pages publishes the files from `main` without a build step. For every push to `main` or merge into `main`, increment the two-digit suffix once (for example, `.01` to `.02`) and update the date prefix to that deployment date in `YYYYMMDD` format. Include the same updated stamp in both HTML files and this README in the change being deployed. Pushes to feature branches do not increment the public version.

## Hosting and future custom domain

The project can be hosted as static files on GitHub Pages without a build command. The pages use relative CSS and script links; `data-site-root` resolves JSON and image paths from the repository root, including under a project URL such as `https://igolovic.github.io/bit-lab-website/`.

When publication is approved, choose the repository root (`/`) as the Pages publishing folder if publishing from a branch. GitHub also supports a custom Actions workflow. See [GitHub's publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

A custom domain is not configured. After the domain is registered and approved, configure it in the repository's Pages settings, add the DNS records required by GitHub for that exact domain, and verify HTTPS before setting production SEO URLs. Do not guess or add domain names or DNS values to the site. See [GitHub's custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

## SEO and sharing metadata

Each page has its own HTML `lang`, translated title and meta description, Open Graph title/description and locale, and reciprocal Croatian/English `hreflang` references. JavaScript resolves the alternate URLs against the active site origin and repository root. No production canonical URL or `og:url` is set because the custom domain is not confirmed. There is currently no sitemap; add one only after the final public URLs are known. `robots.txt` currently allows crawling without advertising an unconfigured sitemap.

## Chatbot status and backend roadmap

The AI assistant is still in development and has no live chat interface. The page shows an availability notice and a link to the contact section so visitors do not enter messages that cannot be answered. The local FastAPI scaffold can call the OpenAI API when a server-side key is configured, but it has not been deployed or connected to the website. The configured business email is shown as a visible `mailto:` link so visitors can see the recipient before opening their email app; there is no contact form.

The existing frontend request interface expects a `POST` with JSON `{ "message": "..." }` and a JSON response with a string `reply`. The local API also requires a `language` value (`hr` or `en`) so it can respond in the page language; update the frontend request when the API is ready to connect. Before public connection, add request limits and spend controls, configure CORS for the confirmed website origin, and store all AI provider credentials only on the server. Never place API keys, passwords, tokens, or other secrets in `config.js`, HTML, JSON, or any other browser-delivered file.

## Privacy and security

This is a public repository and GitHub Pages sites are publicly accessible. Only publish approved public business information. The approved business name and address are listed above. Do not add private Gmail addresses, personal phone numbers, dates of birth, personal CVs, credentials, access codes, keys, passwords, tokens, private customer information, or confidential project details. Do not imply legal compliance or invent registration, tax, VAT, owner, or customer data.

Google Analytics 4 is active on both language pages and can collect website usage data. Review the public privacy information and applicable consent requirements with the business owner before treating the analytics setup as ready for production. Do not send personal or sensitive information to Google Analytics.

`.gitignore` helps prevent some local files from being added, but it does not remove a file already tracked or erase it from Git history. Check carefully before staging and publishing. If private information is found in history, follow the repository owner's security process; deleting a current file alone does not remove historical copies.

## Testing and accessibility

There is no automated test runner or build pipeline. Before a release, use the local server and check both URLs. Run the syntax and JSON checks available in the environment, for example:

```powershell
node --check js/main.js
node --check js/language.js
node --check js/chatbot.js
node --check js/config.js
python -m json.tool content/hr.json
python -m json.tool content/en.json
```

Also verify HTML section IDs and internal links, CSS/JavaScript/JSON/image requests, and that both language versions load their own content. In a browser, check Croatian and English in both themes, header/footer links, mobile navigation visibility and keyboard access, the configured `mailto:` contact action, and the AI assistant status notice. Check desktop and mobile widths, keyboard focus, contrast, screen-reader labels, reduced-motion behavior, browser console errors, and horizontal overflow. Do not report browser checks as complete unless a browser was actually used.

Use semantic headings, `nav`, `address`, labelled form controls, descriptive image alt text, visible focus, and native links/buttons. The mobile menu's state is exposed through `aria-expanded` and `aria-controls`.

## Central TODO

Status meanings: **Done** means implemented and verified; **In progress** means implementation exists but verification or approval remains; **Pending** means not completed; **Future** means intentionally deferred.

### Done

- Separate Croatian `/` and English `/en/` static pages with JSON-backed content.
- Shared CSS, JavaScript, and image assets; independent light/dark theme preference.
- AI assistant status notice; no chat form, backend, or AI service.
- About text names the Government of Lower Austria and gives the Croatian translation alongside its official German name.
- Approved business name and address shown in both page footers.
- Approved public business email configured for the contact action.
- Google Analytics 4 tag installed on both language pages with measurement ID `G-5YFH9G5GQH`.

### In progress

- Finish and verify header/footer navigation. The same six links and order are implemented in both headers and footers; complete browser verification in both languages and at desktop/mobile sizes.
- The FastAPI backend scaffold exists locally with `/health` and `/api/chat`, but it has not been run with a real OpenAI API key, deployed to a host, or connected to the website. Choose between Railway and AWS Lambda with API Gateway, then add rate limits and cost safeguards before making the API public.

### Pending

- Browser-test both languages in light and dark themes, including language navigation, theme persistence, images, AI assistant status notice, and contact state.
- Test mobile layout and navigation on real browser viewports and devices.
- Review the public repository and Git history for accidental private information before further publication.
- Review and publish appropriate privacy information and determine whether an analytics consent interface is required before broader production use.
- Verify any additional registration, tax, or legal details with the business owner before adding them. Do not state or imply full legal compliance without appropriate review.
- Connect the approved custom domain after registration and DNS setup.
- Configure production canonical/social URLs and publish a sitemap once final URLs are confirmed.
- Complete, review, and approve the new light/dark animated cat GIFs and any bottle illustration replacements before changing current assets.

#### Graphic and content design refinements

- Replace the current B-monogram favicon with a cat icon based on the existing cat artwork. Check that it reads clearly at browser-tab and touch-icon sizes. Prepare any adaptation as a candidate (Nano Bannano or a manual edit may be explored if needed); review and approve it before replacing the current favicon files.
- Review existing and future graphics for visual elements commonly associated with generic AI-generated designs. Avoid decorative arrows and flow indicators such as `->` or arrow-led labels. Prefer clean, intentional, individually designed visuals.
- Keep code-like expressions such as `design(); build();` out of the opening `<html>` tag and do not use them as HTML markup. If executable, place them in an appropriate `<script>` element; if displayed as text, use a dedicated visual text element. Review the relevant design implementation when addressing this item.
- Reconsider the generic “Digital Laboratory” graphic wording. If no meaningful, creative phrase is found, explore an abstract, code-inspired visual language. Possible directions include meaningful expressions such as `concept(); design(); implementation();`, or the ASCII binary representation of `BIT-LAB`: `01000010 01001001 01010100 00101101 01001100 01000001 01000010`. Keep any result readable, professional, distinctive, and consistent with the existing brand identity.

### Future

- Add controlled PDF uploads and a RAG workflow after access control, storage, customer separation, retention, and deletion rules are agreed. Evaluate PostgreSQL with `pgvector` only when the approved document collection needs semantic search.
