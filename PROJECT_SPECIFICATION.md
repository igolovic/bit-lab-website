# BIT-LAB Website --- Functional Specification

## Version 1.0 --- Initial Development

**Project:** BIT-LAB Website\
**Primary language:** Croatian\
**Secondary language:** English\
**Website type:** Static, bilingual, single-page website\
**Frontend:** HTML5, CSS3, vanilla JavaScript\
**Content storage:** JSON files\
**Initial hosting target:** GitHub Pages\
**Chatbot backend:** Future Python/FastAPI application

------------------------------------------------------------------------

# 1. Main objective

Build a functional bilingual website for BIT-LAB, a Croatian software
development business.

The website should communicate BIT-LAB's services to owners and
decision-makers in small and medium-sized businesses.

The primary business objective is to generate inquiries from potential
customers.

The website must be easy to understand, maintain, responsive on desktop,
tablet and mobile, available in Croatian and English, independent of any
final visual design, suitable for future redesign without rewriting
functionality, and simple enough for a beginner programmer to
understand.

# 2. Technical principles

Use only HTML5, CSS3, vanilla JavaScript and JSON for website content.

Do not introduce React, Angular, Vue, Bootstrap, Tailwind or other
frameworks. Do not introduce a database, build system or unnecessary
dependencies.

Keep concerns separate: 1. HTML --- page structure. 2. CSS --- visual
presentation. 3. JavaScript --- functionality. 4. JSON --- website text
and content.

Avoid inline CSS and inline JavaScript. Use semantic HTML elements and
meaningful class names. Keep code documented where necessary, but avoid
excessive comments.

# 3. Website structure

The website will initially be a single-page website. Navigation links
should take visitors to corresponding sections using HTML anchor
navigation.

Sections, in order: 1. Header and navigation. 2. Hero / introduction. 3.
Services. 4. Why BIT-LAB? 5. How cooperation works. 6. AI chatbot
demonstration. 7. Contact. 8. Footer.

Suggested IDs: `home`, `services`, `about`, `process`, `ai-assistant`,
`contact`.

# 4. Header and navigation

The header should contain a BIT-LAB text or logo placeholder, navigation
links, and a language selector (HR / EN).

Croatian navigation: - Početna - Usluge - O nama - Kako radimo - AI
asistent - Kontakt

English navigation: - Home - Services - About - How we work - AI
assistant - Contact

Requirements: - Clicking a navigation item moves to the corresponding
section. - The language selector switches between Croatian and
English. - The selected language remains consistent while navigating. -
Navigation works on mobile devices. - Mobile navigation is keyboard
accessible. - The active language is identifiable. - Do not implement
complicated navigation animations.

# 5. Language management

Website content must be stored separately in `content/hr.json` and
`content/en.json`.

JavaScript should load the appropriate JSON file using the Fetch API.
The HTML structure should be shared between both languages. Do not
duplicate the complete HTML page for each language.

Requirements: - Croatian is the default language. - English is available
through the language selector. - Language switching must not reload the
entire website unnecessarily. - The selected language may be remembered
using localStorage. - If no saved preference exists, use Croatian. - If
the requested language cannot be loaded, show a clear fallback or error
rather than displaying an empty page. - Both JSON files must contain
equivalent content keys.

Test through a local HTTP server because browser restrictions can
prevent JSON files from loading correctly when opening `index.html`
directly.

# 6. Hero section

Purpose: Immediately communicate what BIT-LAB does.

Croatian headline:

"Softverska rješenja koja pojednostavljuju vaše poslovanje."

Croatian supporting text:

"Pomažemo tvrtkama unaprijediti postojeće aplikacije, povezati poslovne
sustave i pronaći praktična rješenja za svakodnevne izazove."

English headline:

"Software solutions that simplify your business."

English supporting text:

"We help businesses improve existing applications, connect business
systems, and find practical solutions to everyday challenges."

Primary action: - Croatian: "Razgovarajmo o vašem projektu" - English:
"Let's discuss your project"

The primary action navigates to the contact section.

Secondary action: - Croatian: "Isprobajte AI asistenta" - English: "Try
our AI assistant"

The secondary action navigates to the chatbot demonstration section.

# 7. Services section

Display three service categories. Each service should have a title,
short description, optional longer description, and optional simple icon
placeholder.

## Service 1: Business software development

Croatian title: "Razvoj poslovnog softvera"\
English title: "Business Software Development"

Description: Development of business applications adapted to specific
company requirements and workflows.

Examples: - Custom web applications. - Business process applications. -
Application integrations. - APIs and data exchange between systems.

## Service 2: Application maintenance and improvement

Croatian title: "Održavanje i unapređenje aplikacija"\
English title: "Application Maintenance and Improvement"

Description: Maintenance, improvement and modernization of existing
business applications.

Examples: - Bug fixing. - New functionality. - Application
improvements. - Maintenance of older systems. - Integration of existing
applications.

## Service 3: AI chatbots and business assistants

Croatian title: "AI chatbotovi i poslovni asistenti"\
English title: "AI Chatbots and Business Assistants"

Description: Practical AI assistants that help businesses access
information and documentation more easily.

Examples: - Assistants based on PDF documents. - Product documentation
search. - Technical documentation. - Internal company information. -
Frequently asked questions.

Do not make claims about guaranteed AI accuracy.

# 8. Why BIT-LAB section

Purpose: Establish credibility and explain the business approach.

The content should communicate: - Practical solutions instead of
unnecessary complexity. - Experience with real business applications. -
Understanding of business processes. - Incremental development. - Direct
and understandable communication. - Solutions adapted to customer
requirements.

Do not invent testimonials, customers, customer logos, awards or
certifications.

# 9. Cooperation process section

Explain how a potential customer can start working with BIT-LAB.

Four steps: 1. Understand the problem. 2. Define a possible solution. 3.
Agree on scope and next steps. 4. Develop and improve the solution.

The content should be available in both languages. Keep the explanation
short and understandable.

# 10. AI chatbot demonstration section

For the initial website, implement only the frontend interface. The
chatbot backend is a separate future development task.

The interface should contain: - A chatbot heading. - A short explanation
of what the demonstration represents. - A conversation display area. - A
text input. - A Send button. - A loading indicator. - An area for
displaying errors.

The interface should support: - Typing a message. - Sending a message
using the Send button. - Sending a message using Enter. - Displaying the
user's message. - Displaying an assistant response. - Preventing empty
messages. - Preventing multiple simultaneous submissions. - Displaying a
waiting state. - Displaying an understandable error message.

IMPORTANT: - For this development phase, do not connect to any AI
service. - Create a clean JavaScript interface that can later
communicate with a Python/FastAPI backend. - Keep the backend URL
configurable in one place. - Do not hard-code secret API keys anywhere
in frontend code. - If the backend is unavailable, the interface should
communicate that the demonstration is not yet available. - Do not
simulate real AI functionality or pretend that a real AI response was
generated.

# 11. Contact section

The initial contact method is email only. There will be no contact form
in version 1.

Croatian:

"Imate ideju ili problem koji treba riješiti? Javite nam se i
razgovarajmo o mogućem rješenju."

English:

"Have an idea or a problem that needs solving? Get in touch and let's
discuss a possible solution."

Include a contact button that uses a `mailto` link.

The actual business email address has not yet been provided.

Therefore: - Use a configurable email placeholder. - Do not invent an
email address. - Do not expose private personal contact information. -
If no approved email address is configured, hide or disable the email
action and show an appropriate temporary message.

The email address should be configurable without changing the page
structure.

# 12. Footer

Include: - BIT-LAB. - Short business description. - Navigation links. -
Language selector if appropriate. - Copyright notice with automatically
updated year.

Do not invent a physical address, telephone number or social media
profiles.

# 13. Responsive behaviour

The website must work on desktop computers, tablets and mobile phones.

Requirements: - No horizontal overflow. - Navigation usable on mobile. -
Text readable on smaller screens. - Buttons sufficiently large for touch
interaction. - Content sections adapt to available width. - Chatbot
interface usable on mobile.

Use flexible CSS rather than fixed page widths.

# 14. Accessibility and usability

Follow basic accessibility practices: - Semantic HTML. - Correct heading
hierarchy. - Labels for form controls. - Keyboard-accessible
navigation. - Visible keyboard focus. - Sufficient contrast for readable
text. - Alternative text for informative images. - Appropriate ARIA
attributes where needed.

Do not use ARIA unnecessarily when native HTML elements already provide
the required functionality.

# 15. Design independence

This is an important architectural requirement. The final visual design
will be provided separately at a later stage.

Therefore: - Do not create a final brand identity. - Do not select a
final font. - Do not invent a logo. - Do not create elaborate visual
effects. - Do not introduce strong visual styling. - Do not hard-code
design decisions into JavaScript. - Do not use inline styles.

Use minimal neutral CSS only where necessary for usability.

Create CSS variables for basic design properties so that colours,
typography, spacing and other visual properties can be changed centrally
later.

The website should be easy to redesign without changing its content or
business logic.

# 16. Error handling

Implement understandable error handling.

Examples: - JSON content file cannot be loaded. - Requested language is
unavailable. - Chatbot backend is unavailable. - User attempts to send
an empty message. - Contact email has not been configured.

Do not expose technical stack traces or confidential information to
visitors.

# 17. JavaScript file organization

Use the following JavaScript files, keeping each responsibility separate:

- `js/main.js` — the entry point that initializes the website and connects its components.
- `js/language.js` — loads the Croatian or English JSON content, updates translated page elements, updates the document language, and handles the saved language preference if implemented.
- `js/chatbot.js` — manages the chatbot interface, user message display, input validation, unavailable state, and future communication with the backend.
- `js/config.js` — contains public, non-secret frontend configuration, such as the approved business contact email and the future chatbot backend URL.

Keep the backend URL and contact email configurable in one place. They may remain unset until approved values are available.

IMPORTANT SECURITY REQUIREMENT:
`config.js` is delivered to every website visitor. Never put API keys, passwords, tokens, private credentials, or other secrets in this file or anywhere in frontend code. Any future AI API key must be stored securely on the server side in the Python/FastAPI backend.

Do not create a Python backend as part of this initial website implementation.

# 18. Project documentation

Update README.md to explain: - Project purpose. - Folder structure. -
Technologies used. - How to run the website locally. - How to change
Croatian and English content. - How language switching works. - Where
the contact email is configured. - How the chatbot frontend is prepared
for future backend integration. - How to publish the static website
through GitHub Pages.

The instructions should be suitable for a beginner.

# 19. Testing requirements

Before declaring the initial implementation complete, verify: 1. Website
loads locally. 2. Croatian content loads correctly. 3. English content
loads correctly. 4. Language switching works. 5. Navigation links work.
6. Hero buttons navigate correctly. 7. Contact button behaves correctly
when an email is configured. 8. Contact action is not falsely presented
as functional when no email is configured. 9. Chatbot input accepts
text. 10. Empty chatbot messages are rejected. 11. Chatbot loading and
error states work. 12. No real AI connection is assumed. 13. Mobile
layout is usable. 14. No unnecessary external dependencies exist. 15.
The project remains understandable and maintainable.

# 20. Development restrictions

For this initial implementation, do not: - Build the Python backend. -
Connect to an AI API. - Create a database. - Implement RAG. - Create a
vector database. - Add a customer login system. - Add an administration
panel. - Add a contact form. - Add analytics. - Introduce frontend
frameworks. - Add unnecessary dependencies.

These can be considered in later phases.

# 21. Definition of completion

Version 1 of the frontend is complete when: - The single-page website
works. - Both languages work. - All sections are present. - Navigation
works. - Email contact is configurable. - The chatbot interface works as
a frontend component without pretending to have AI connectivity. - The
website is responsive. - The code is clearly separated and documented. -
The project can be published as a static website. - The visual design
can be changed later without rewriting functionality.

**The priority is a reliable, functional foundation --- not a finished
visual design.**
