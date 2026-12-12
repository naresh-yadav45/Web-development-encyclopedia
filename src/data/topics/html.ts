import { t } from './helper';
import type { RawTopic } from '../../types';

export const html: RawTopic[] = [
  t('Introduction to HTML', 'Beginner',
    'HTML (HyperText Markup Language) is the standard markup language that describes the structure and meaning of content on a web page.',
    ['HTML is not a programming language. It labels content with elements so the browser knows what is a heading, a paragraph, a link or an image, and it builds an in-memory tree called the DOM from that markup.',
     'Every page you visit ends up as HTML in the browser, even when it was produced by React or Next.js. CSS decides how elements look and JavaScript decides how they behave.'],
    ['html', '<tagname attribute="value">Content goes here</tagname>'],
    ['html', `<h1>My first page</h1>
<p>HTML describes <strong>structure</strong>, not appearance.</p>`],
    'A large heading "My first page" followed by a paragraph where the word "structure" is bold.',
    ['Choosing a tag because of how it looks by default (for example a heading just to get big text).', 'Relying on the browser to silently repair missing closing tags.'],
    ['Pick elements for their meaning first and style them with CSS afterwards.', 'Run your markup through the W3C validator while learning.'],
    ['HTML defines structure and meaning, not design.', 'The browser parses markup into the DOM tree.']),

  t('HTML Document Structure', 'Beginner',
    'Every HTML document follows a fixed skeleton: a doctype, a root html element, a head with metadata and a body with visible content.',
    ['The doctype tells the browser to use standards mode instead of quirks mode. The html element wraps everything and should carry a lang attribute so screen readers and translators know the language.',
     'The head holds information about the page (title, charset, viewport, stylesheets) that is not displayed. The body holds everything the user actually sees.'],
    ['html', `<!DOCTYPE html>
<html lang="en">
  <head>...</head>
  <body>...</body>
</html>`],
    ['html', `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page Structure</title>
  </head>
  <body>
    <h1>Hello, structure!</h1>
  </body>
</html>`],
    'The browser tab shows "Page Structure" and the page displays the heading "Hello, structure!".',
    ['Leaving out the doctype, which triggers quirks mode.', 'Putting visible elements inside the head or metadata inside the body.'],
    ['Always set lang on the html element.', 'Declare UTF-8 early in the head so characters render correctly.'],
    ['Doctype, html, head and body make up every page.', 'The head is for metadata, the body is for content.']),

  t('Tags and Elements', 'Beginner',
    'An element is a complete unit made of an opening tag, content and a closing tag; some elements are void and have no content or closing tag.',
    ['Tags are the keywords in angle brackets, while an element is the whole thing including its content. Elements can be nested inside each other, which creates the parent and child relationships of the DOM.',
     'Void elements such as br, hr, img and input cannot have children and never get a closing tag. Elements are either block-level (start a new line) or inline (flow inside text) by default.'],
    ['html', `<p>Paragraph element</p>   <!-- opening tag, content, closing tag -->
<br />                  <!-- void element -->`],
    ['html', `<div>
  <p>This paragraph is <em>nested</em> inside a div.</p>
  <hr />
  <p>Second paragraph after a void hr element.</p>
</div>`],
    'Two paragraphs separated by a horizontal line; "nested" appears in italics.',
    ['Improper nesting such as <b><i>text</b></i>.', 'Writing a closing tag for void elements like </br>.'],
    ['Close tags in the reverse order you opened them.', 'Indent nested elements to make the tree visible.'],
    ['Element = opening tag + content + closing tag.', 'Void elements have no content and no closing tag.']),

  t('Attributes', 'Beginner',
    'Attributes provide extra information about an element and always live inside the opening tag as name="value" pairs.',
    ['Global attributes such as id, class, title, lang, hidden and style work on every element, while others are element-specific, like href on a, src on img or type on input.',
     'Boolean attributes (disabled, checked, required) are true when present. Custom data-* attributes let you attach your own data that JavaScript can read through the dataset property.'],
    ['html', '<element attribute="value" another-attribute="value">'],
    ['html', `<a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer" title="MDN Web Docs">Visit MDN</a>
<button data-action="save" disabled>Save (disabled)</button>
<p id="note" class="highlight" data-level="2">Element with id, class and data attributes</p>`],
    'A link labelled "Visit MDN", a greyed-out Save button and a paragraph of text.',
    ['Using the same id on multiple elements.', 'Writing disabled="false" and expecting it to enable the control (any presence means true).'],
    ['Quote attribute values.', 'Use rel="noopener noreferrer" together with target="_blank".'],
    ['Attributes configure elements.', 'Boolean attributes are true by presence alone.']),

  t('Headings and Paragraphs', 'Beginner',
    'Headings h1 to h6 define a hierarchy of sections, and the p element represents a paragraph of text.',
    ['Headings create the outline of a page that screen-reader users navigate by. There should normally be one h1 describing the page, with h2 to h6 nested without skipping levels.',
     'Browsers collapse extra whitespace inside paragraphs. Use p for blocks of text, br only for line breaks that are part of the content such as addresses, and CSS for spacing.'],
    ['html', `<h1>Main title</h1>
<h2>Section</h2>
<p>Paragraph text.</p>`],
    ['html', `<h1>Learning HTML</h1>
<h2>Why it matters</h2>
<p>HTML is the foundation of the web.</p>
<h2>Where to start</h2>
<h3>Elements</h3>
<p>Begin with headings, paragraphs and links.</p>`],
    'A heading hierarchy: one h1, two h2 sections and an h3 under the second h2, each followed by text.',
    ['Skipping from h1 to h4 for a smaller font size.', 'Using several <br> tags to create vertical spacing.'],
    ['Use CSS to change heading size, not the heading level.', 'Keep headings descriptive so they make sense out of context.'],
    ['Headings form the document outline.', 'Use p for paragraphs and CSS for spacing.']),

  t('Text Formatting', 'Beginner',
    'Text-level elements add meaning to words inside a paragraph: strong for importance, em for emphasis, mark for highlights, code for code and more.',
    ['Prefer semantic elements over purely visual ones. strong and em express importance and stress, which assistive technology can convey, while b and i are only for stylistic offsets.',
     'Other useful inline elements include small for side comments, sub and sup for scripts, del and ins for edits, abbr for abbreviations and kbd for keyboard input.'],
    ['html', '<strong>important</strong> <em>stressed</em> <mark>highlighted</mark> <code>code</code>'],
    ['html', `<p>Water is H<sub>2</sub>O and E = mc<sup>2</sup>.</p>
<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to <strong>save</strong>.</p>
<p>Price: <del>$20</del> <ins>$15</ins> <mark>Limited offer</mark></p>`],
    'Chemical and math notation with sub/superscripts, keyboard keys styled as keys, a struck-through old price and a highlighted offer.',
    ['Using b and i everywhere instead of strong and em.', 'Using p with inline styles instead of the right inline element.'],
    ['Choose the element that matches the meaning.', 'Use abbr with a title to explain abbreviations.'],
    ['Inline elements add meaning inside text.', 'strong and em carry semantics; b and i are stylistic.']),

  t('Links and Images', 'Beginner',
    'The a element creates hyperlinks to pages, files or page sections, and the img element embeds images with required alternative text.',
    ['Links can be absolute (full URL), relative (path from the current page) or fragment links that jump to an id. Link text should describe the destination, not say "click here".',
     'Images need an alt attribute that conveys their purpose; use alt="" for purely decorative images. Setting width and height prevents layout shifts while the image loads.'],
    ['html', `<a href="URL">Link text</a>
<img src="image.jpg" alt="Description" width="400" height="300" />`],
    ['html', `<nav>
  <a href="#details">Jump to details</a> |
  <a href="mailto:hello@example.com">Email us</a>
</nav>
<img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='80'><rect width='160' height='80' rx='10' fill='%232457F5'/><text x='80' y='48' fill='white' font-size='18' text-anchor='middle'>Logo</text></svg>"
     alt="Blue rounded logo placeholder" width="160" height="80" />
<h3 id="details">Details</h3>`],
    'Two links, a blue rounded image labelled Logo and a heading that the first link jumps to.',
    ['Missing alt text on informative images.', 'Link text such as "click here" or "read more" with no context.'],
    ['Describe the target in the link text itself.', 'Provide width and height or use CSS aspect-ratio for images.'],
    ['Links use href; images use src and alt.', 'Good alt text is part of accessibility.']),

  t('Lists', 'Beginner',
    'HTML has ordered lists (ol), unordered lists (ul) and description lists (dl), all built from list items.',
    ['Use ul when order does not matter, ol when sequence matters (steps, rankings), and dl for term and description pairs such as glossaries. Only li elements may be direct children of ul and ol.',
     'Lists can be nested by placing a new list inside an li. The ol element supports start, reversed and type attributes.'],
    ['html', `<ul><li>Item</li></ul>
<ol><li>Step</li></ol>
<dl><dt>Term</dt><dd>Definition</dd></dl>`],
    ['html', `<ol start="3">
  <li>Install Node.js</li>
  <li>Run npm install
    <ul><li>Wait for packages</li><li>Check for errors</li></ul>
  </li>
</ol>
<dl>
  <dt>DOM</dt>
  <dd>Document Object Model</dd>
</dl>`],
    'A numbered list starting at 3 with a bulleted sub-list, followed by a term and its definition.',
    ['Placing text directly inside ul without li.', 'Using lists only for layout, such as faking a navigation grid.'],
    ['Use real lists for navigation menus.', 'Use dl for key-value style content.'],
    ['ul for unordered, ol for ordered, dl for definitions.', 'List items must be li (or dt/dd for description lists).']),

  t('Tables', 'Beginner',
    'Tables display tabular data in rows and columns using table, tr, th and td, with optional thead, tbody and tfoot grouping.',
    ['Tables are for data, never for page layout. th defines header cells, and the scope attribute tells assistive technology whether a header applies to a column or row.',
     'caption gives the table an accessible title, and colspan and rowspan let cells span several columns or rows.'],
    ['html', `<table>
  <caption>Title</caption>
  <thead><tr><th scope="col">Head</th></tr></thead>
  <tbody><tr><td>Cell</td></tr></tbody>
</table>`],
    ['html', `<table border="1" cellpadding="6">
  <caption>Course schedule</caption>
  <thead>
    <tr><th scope="col">Topic</th><th scope="col">Hours</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">HTML</th><td>4</td></tr>
    <tr><th scope="row">CSS</th><td>6</td></tr>
  </tbody>
  <tfoot><tr><td>Total</td><td>10</td></tr></tfoot>
</table>`],
    'A bordered table with a caption, a header row, two data rows and a total row.',
    ['Using tables to position page layout.', 'Leaving out th cells so the table has no headers.'],
    ['Add caption and scope for accessibility.', 'Wrap wide tables in a scrollable container on mobile.'],
    ['Tables are for tabular data.', 'th, caption and scope make tables accessible.']),

  t('Forms and Input Types', 'Beginner',
    'Forms collect user input with form, label, input, select, textarea and button elements, and the input type attribute selects the kind of control.',
    ['The type attribute unlocks built-in validation and mobile keyboards: email, number, date, tel, url, password, range, color, file and more. Each control needs a label connected by for and id or by wrapping.',
     'The name attribute becomes the key in submitted data, and attributes like required, min, max, minlength and pattern enable native validation before JavaScript is involved.'],
    ['html', `<form action="/submit" method="post">
  <label for="id">Label</label>
  <input id="id" name="field" type="text" required />
  <button type="submit">Send</button>
</form>`],
    ['html', `<form onsubmit="return false">
  <label for="email">Email</label><br />
  <input id="email" name="email" type="email" placeholder="you@example.com" required /><br /><br />
  <label for="age">Age</label><br />
  <input id="age" name="age" type="number" min="13" max="120" /><br /><br />
  <label for="lvl">Level</label><br />
  <select id="lvl" name="lvl"><option>Beginner</option><option>Advanced</option></select><br /><br />
  <label><input type="checkbox" name="news" /> Subscribe</label><br /><br />
  <button type="submit">Send</button>
</form>`],
    'A form with email, age, a select, a checkbox and a Send button; invalid email or empty required fields show browser validation messages.',
    ['Using placeholder instead of a visible label.', 'Forgetting the name attribute so the value is never submitted.'],
    ['Associate every control with a label.', 'Choose the most specific input type for better keyboards and validation.'],
    ['Input type changes validation and keyboard.', 'Labels and name attributes are essential.']),

  t('Semantic HTML', 'Intermediate',
    'Semantic HTML uses elements like header, nav, main, article, section, aside and footer that describe the role of content rather than just its look.',
    ['Semantic elements give meaning to browsers, search engines and assistive tools. A screen-reader user can jump straight to the main landmark or navigation, which is impossible with anonymous div soup.',
     'Use article for self-contained content, section for thematic groups with a heading, aside for related side content and figure with figcaption for illustrated media.'],
    ['html', `<header></header>
<nav></nav>
<main><article></article><aside></aside></main>
<footer></footer>`],
    ['html', `<header><h1>Dev Blog</h1><nav><a href="#">Home</a> <a href="#">Posts</a></nav></header>
<main>
  <article>
    <h2>Understanding the DOM</h2>
    <p>The DOM is a tree of objects representing the page.</p>
    <figure><figcaption>Fig 1: A simple DOM tree</figcaption></figure>
  </article>
  <aside>Related: Event Loop</aside>
</main>
<footer><small>&copy; 2026 Dev Blog</small></footer>`],
    'A page with a header and navigation, a main article with a figure caption, a sidebar note and a footer.',
    ['Wrapping everything in div elements with class names only.', 'Using more than one main element per page.'],
    ['Start with landmarks, then use div only when no semantic element fits.', 'Give every section a heading.'],
    ['Semantic elements describe purpose.', 'Landmarks improve accessibility and SEO.']),

  t('Audio and Video', 'Intermediate',
    'The audio and video elements embed media natively with built-in controls and multiple source fallbacks.',
    ['Provide several source elements in different formats (for example MP4 and WebM) and the browser picks the first one it supports. The controls attribute shows the default player UI.',
     'Use track to add captions or subtitles, preload to hint how much to download, and poster to show a preview image. Autoplay with sound is blocked by most browsers.'],
    ['html', `<video controls width="480" poster="poster.jpg">
  <source src="movie.mp4" type="video/mp4" />
</video>`],
    ['html', `<video controls width="320" preload="metadata" poster="poster.jpg">
  <source src="lesson.webm" type="video/webm" />
  <source src="lesson.mp4" type="video/mp4" />
  <track kind="captions" src="lesson.en.vtt" srclang="en" label="English" />
  Your browser does not support video.
</video>
<audio controls><source src="podcast.mp3" type="audio/mpeg" /></audio>`],
    'A video player and an audio player with controls (media files are placeholders, so the preview shows empty players).',
    ['Using autoplay with sound and expecting it to work.', 'Omitting captions for spoken content.'],
    ['Offer captions with the track element.', 'Use preload="metadata" to save bandwidth.'],
    ['video and audio embed media without plugins.', 'Multiple source elements provide format fallback.'],
    { noPreview: true }),

  t('Iframes', 'Intermediate',
    'The iframe element embeds another HTML page inside the current page in an isolated browsing context.',
    ['Iframes are used for maps, videos and third-party widgets. Always give them a title for accessibility and use the sandbox attribute to restrict what embedded content can do.',
     'Some sites forbid embedding through X-Frame-Options or CSP frame-ancestors headers. Use loading="lazy" to defer offscreen iframes.'],
    ['html', '<iframe src="URL" title="Description" width="600" height="400" loading="lazy" sandbox></iframe>'],
    ['html', `<iframe
  title="Embedded greeting"
  width="300" height="100"
  sandbox
  srcdoc="<h3 style='font-family:sans-serif'>Hello from inside an iframe</h3>">
</iframe>`],
    'A small framed box showing the heading "Hello from inside an iframe".',
    ['Embedding untrusted pages without sandbox.', 'Forgetting the title attribute.'],
    ['Apply the minimum sandbox permissions needed.', 'Lazy load iframes below the fold.'],
    ['iframes embed other documents.', 'sandbox and title are best practice.']),

  t('HTML5 Features', 'Intermediate',
    'HTML5 introduced semantic elements, native media, canvas, form controls and interactive widgets such as details and dialog.',
    ['Interactive elements like details/summary give accordions with no JavaScript, progress and meter display values, and the picture element serves responsive images.',
     'The dialog element provides accessible modal dialogs through showModal(), while canvas and SVG enable drawing and graphics.'],
    ['html', `<details><summary>Title</summary>Hidden content</details>
<progress value="40" max="100"></progress>`],
    ['html', `<details open>
  <summary>What is HTML5?</summary>
  <p>The current living standard for HTML.</p>
</details>
<p>Download: <progress value="65" max="100">65%</progress></p>
<p>Disk: <meter min="0" max="100" low="30" high="80" optimum="20" value="45">45</meter></p>
<picture>
  <source media="(min-width: 800px)" srcset="large.jpg" />
  <img src="small.jpg" alt="Responsive example" />
</picture>`],
    'An expandable details block already open, a 65% progress bar and a meter; the picture shows its fallback image.',
    ['Using a div with JavaScript to build an accordion that details already provides.', 'Forgetting a fallback img inside picture.'],
    ['Prefer native elements before custom widgets.', 'Always provide alt on the img inside picture.'],
    ['Native elements reduce JavaScript.', 'details, dialog, picture, progress and meter are HTML5 additions.']),

  t('Meta Tags', 'Intermediate',
    'Meta tags in the head provide metadata about the page for browsers, search engines and social platforms.',
    ['The charset and viewport meta tags are essential for correct rendering on mobile. The description meta tag is often used as the search snippet.',
     'Open Graph tags (og:title, og:image) control social previews, and robots meta controls indexing. Metadata is not displayed on the page.'],
    ['html', `<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="description" content="Short summary" />`],
    ['html', `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Web Dev Encyclopedia</title>
  <meta name="description" content="Learn web development step by step." />
  <meta name="robots" content="index, follow" />
  <meta property="og:title" content="Web Dev Encyclopedia" />
  <meta property="og:type" content="website" />
  <meta name="theme-color" content="#2457F5" />
</head>`],
    'Nothing is displayed on the page; the browser tab, search snippet and social cards use the data.',
    ['Missing viewport meta so mobile pages render zoomed out.', 'Using the same description on every page.'],
    ['Write a unique description of 120 to 160 characters per page.', 'Set a theme-color for mobile browser chrome.'],
    ['Meta tags describe the page to machines.', 'charset and viewport are mandatory basics.'],
    { noPreview: true }),

  t('Accessibility', 'Intermediate',
    'Web accessibility means building pages that people with disabilities can perceive, operate and understand, using semantic HTML and ARIA where needed.',
    ['Start with native elements: buttons for actions, links for navigation, labels for inputs. These give keyboard support and correct roles for free. Ensure visible focus, sufficient contrast and logical tab order.',
     'ARIA attributes (aria-label, aria-expanded, role) supplement HTML when no native element exists. The first rule of ARIA is to use a native element instead whenever possible.'],
    ['html', `<button aria-label="Close dialog">X</button>
<img src="x.png" alt="Meaningful description" />`],
    ['html', `<a href="#main" style="position:absolute;left:-999px">Skip to content</a>
<button aria-expanded="false" aria-controls="menu">Menu</button>
<ul id="menu" hidden><li><a href="#">Home</a></li></ul>
<label for="q">Search</label>
<input id="q" type="search" />
<main id="main"><h1>Accessible page</h1></main>`],
    'A Menu button, a search field with a label and a heading; the skip link only appears when it receives keyboard focus styling.',
    ['Using div or span as clickable buttons.', 'Removing the focus outline without an alternative.'],
    ['Test using the keyboard only.', 'Use alt, labels and landmarks before ARIA.'],
    ['Native semantics beat ARIA.', 'Keyboard access and contrast are non-negotiable.']),

  t('SEO Basics', 'Intermediate',
    'Search engine optimization starts with clean semantic HTML: unique titles, descriptions, headings, readable URLs and fast, crawlable pages.',
    ['The title element and the main heading tell search engines what a page is about. Descriptive link text, alt text and structured headings help crawlers understand relationships between content.',
     'A canonical link prevents duplicate content problems, structured data (JSON-LD) enables rich results, and a mobile-friendly, fast page is a ranking signal.'],
    ['html', `<title>Primary Keyword - Brand</title>
<meta name="description" content="..." />
<link rel="canonical" href="https://example.com/page" />`],
    ['html', `<head>
  <title>HTML Forms Guide | Web Dev Encyclopedia</title>
  <meta name="description" content="Learn HTML form elements and validation." />
  <link rel="canonical" href="https://example.com/html/forms" />
  <script type="application/ld+json">
  { "@context": "https://schema.org", "@type": "Article", "headline": "HTML Forms Guide" }
  </script>
</head>`],
    'No visible output; search engines read the title, description, canonical URL and structured data.',
    ['Keyword stuffing in titles and text.', 'Using several h1 headings with no hierarchy.'],
    ['Write for people first and keep titles under about 60 characters.', 'Add a canonical URL to avoid duplicates.'],
    ['Semantic HTML is the foundation of SEO.', 'Titles, descriptions and canonicals matter.'],
    { noPreview: true }),

  t('Common HTML Mistakes', 'Beginner',
    'Most HTML bugs come from a small set of repeated errors: invalid nesting, missing attributes, duplicate ids and misused elements.',
    ['Invalid markup is still rendered because browsers repair it, but each browser may repair it differently and assistive technology can behave unexpectedly.',
     'A validator, a linter and keyboard testing catch the majority of problems early. Fix the structure before reaching for CSS or JavaScript workarounds.'],
    ['html', `<!-- wrong -->
<p><div>Block inside paragraph</div></p>
<!-- right -->
<div><p>Paragraph inside div</p></div>`],
    ['html', `<!-- Mistakes -->
<img src="logo.png">
<a href="/docs"><button>Docs</button></a>
<h1>Title</h1><h1>Another title</h1>

<!-- Fixed -->
<img src="logo.png" alt="Company logo" width="120" height="40" />
<a href="/docs">Docs</a>
<h1>Title</h1><h2>Subtitle</h2>`],
    'Both versions look similar, but the fixed markup is valid and accessible.',
    ['Nesting interactive elements such as a button inside a link.', 'Duplicate ids and missing alt text.'],
    ['Use a validator and a linter in your editor.', 'Fix semantics before adding ARIA or JavaScript.'],
    ['Valid structure prevents inconsistent rendering.', 'Validators and keyboard tests catch most HTML bugs.']),
];
