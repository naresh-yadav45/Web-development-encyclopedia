import { t } from './helper';
import type { RawTopic } from '../../types';

export const css: RawTopic[] = [
  t('Introduction to CSS', 'Beginner',
    'CSS (Cascading Style Sheets) is the language that controls the presentation of HTML: colors, fonts, spacing and layout.',
    ['CSS separates presentation from structure. A stylesheet is a list of rules that select elements and declare how they should look, and the cascade decides which rule wins when several apply.',
     'You can add CSS inline, in a style element, or in an external stylesheet linked from the head. External stylesheets are best because they are cached and reused across pages.'],
    ['css', `selector {
  property: value;
}`],
    ['css', `h1 {
  color: #2457F5;
  font-family: system-ui, sans-serif;
}`],
    'Every h1 on the page turns royal blue and uses the system sans-serif font.',
    ['Using inline styles everywhere, which cannot be reused or overridden easily.', 'Forgetting to link the stylesheet in the head.'],
    ['Keep styles in external files.', 'Prefer classes over element or id selectors for reusable styles.'],
    ['CSS controls presentation.', 'The cascade resolves conflicts between rules.'],
    { previewHtml: '<h1>Styled heading</h1><p>Normal paragraph</p>' }),

  t('CSS Syntax', 'Beginner',
    'A CSS rule consists of a selector and a declaration block containing property and value pairs separated by semicolons.',
    ['The selector chooses which elements are affected. Each declaration inside braces has a property, a colon, a value and a trailing semicolon.',
     'Comments use /* */. Shorthand properties such as margin and border combine several longhand values, and the !important flag overrides normal cascade order and should be avoided.'],
    ['css', `/* comment */
selector, other-selector {
  property: value;
  shorthand: 1px solid red;
}`],
    ['css', `p, li {
  margin: 0 0 12px;          /* shorthand */
  color: #1E2F52;
  line-height: 1.6;
}`],
    'Paragraphs and list items get a bottom margin, dark navy text and comfortable line spacing.',
    ['Missing semicolons between declarations.', 'Using curly quotes or typos in property names, which makes the declaration silently ignored.'],
    ['Group selectors that share declarations.', 'Format one declaration per line.'],
    ['Rules are selector plus declarations.', 'Invalid declarations are ignored, not reported.'],
    { previewHtml: '<p>First paragraph</p><ul><li>List item one</li><li>List item two</li></ul>' }),

  t('Selectors', 'Beginner',
    'Selectors are patterns that match HTML elements by type, class, id, attribute or relationship.',
    ['Type selectors match tags, class selectors (.card) match the class attribute and id selectors (#hero) match one element. Combinators describe relationships: descendant (a b), child (a > b), adjacent sibling (a + b) and general sibling (a ~ b).',
     'Attribute selectors like [type="email"] and modern selectors like :is(), :where() and :has() make complex matching concise.'],
    ['css', `.class  #id  tag  [attr="x"]
parent child
parent > child
a + b   a ~ b
:is(h1, h2)  :has(img)`],
    ['css', `.menu > li > a { text-decoration: none; }
input[type="email"] { border-color: #2457F5; }
.card:has(img) { padding: 0; }
:is(h1, h2, h3) { color: #0B1B3A; }`],
    'Only direct menu links lose underlines, email inputs get blue borders, and cards containing images lose padding.',
    ['Overusing descendant selectors that tie CSS to deep markup.', 'Using ids for styling, which makes specificity hard to override.'],
    ['Style with classes and keep selectors short.', 'Use :where() to lower specificity in base styles.'],
    ['Selectors choose elements by name, class, attribute or relation.', ':has() lets a parent react to its children.']),

  t('Colors and Backgrounds', 'Beginner',
    'CSS supports colors as keywords, hex, rgb(), hsl() and modern formats, and backgrounds can be colors, images or gradients.',
    ['hsl() is handy for building palettes because lightness and saturation are adjustable. Alpha transparency works with rgb(0 0 0 / 50%) and hsl().',
     'The background shorthand sets color, image, position, size and repeat. Always ensure enough contrast between text and background for readability.'],
    ['css', `color: #2457F5;
background: hsl(220 90% 56% / 0.1);
background-image: linear-gradient(135deg, #2457F5, #0B1B3A);`],
    ['css', `.badge {
  color: #1B45D1;
  background-color: hsl(222 100% 96%);
  border: 1px solid rgb(36 87 245 / 0.35);
  padding: 6px 12px;
  border-radius: 999px;
}`],
    'A pill-shaped badge with blue text on a very light blue background.',
    ['Low contrast text such as light grey on white.', 'Using background-image for important content that needs alt text.'],
    ['Define colors as CSS variables.', 'Check contrast ratios (at least 4.5:1 for body text).'],
    ['hsl() makes palette tweaks easy.', 'Contrast matters for readability.'],
    { previewHtml: '<span class="badge">Royal badge</span>' }),

  t('Typography', 'Beginner',
    'Typography properties control font family, size, weight, line height, letter spacing and alignment of text.',
    ['Use a font stack with fallbacks so text always renders. Set line-height as a unitless number (1.5 to 1.7 for body text) and keep line length near 60 to 80 characters.',
     'rem units respect user font-size settings, and clamp() creates fluid sizes that scale between a minimum and maximum.'],
    ['css', `font-family: "Inter", system-ui, sans-serif;
font-size: clamp(1rem, 2vw, 1.25rem);
line-height: 1.6;`],
    ['css', `.article {
  max-width: 65ch;
  font: 400 1.0625rem/1.7 system-ui, sans-serif;
}
.article h1 {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  letter-spacing: -0.02em;
}`],
    'Text stays within a readable width, with a heading that grows smoothly with the viewport.',
    ['Using px for all font sizes, which ignores user preferences.', 'Very long lines of text.'],
    ['Limit line length with ch units.', 'Provide a generic fallback family.'],
    ['Readable text needs good size, spacing and width.', 'clamp() gives fluid typography.'],
    { previewHtml: '<div class="article"><h1>Readable heading</h1><p>Body text with a comfortable line height makes long paragraphs easy to read, even on small screens and across many lines.</p></div>' }),

  t('Box Model', 'Beginner',
    'Every element is a rectangular box made of content, padding, border and margin, and box-sizing decides how width is calculated.',
    ['With the default content-box, width applies to the content only, so padding and border make the box larger. With border-box, width includes padding and border, which is far easier to reason about.',
     'Most projects set box-sizing: border-box globally. Vertical margins between block elements can collapse into one margin.'],
    ['css', `* { box-sizing: border-box; }
.box {
  width: 200px;
  padding: 16px;
  border: 2px solid;
  margin: 24px;
}`],
    ['css', `.box {
  box-sizing: border-box;
  width: 200px;       /* total width stays 200px */
  padding: 16px;
  border: 2px solid #2457F5;
  background: #EEF3FF;
}`],
    'A box that is exactly 200px wide in total, including padding and border.',
    ['Forgetting that padding adds to width with content-box.', 'Being surprised by margin collapsing.'],
    ['Apply border-box globally.', 'Use gap in flex and grid instead of margins between siblings.'],
    ['Content, padding, border, margin.', 'border-box includes padding and border in width.'],
    { previewHtml: '<div class="box">200px wide box</div>' }),

  t('Margin and Padding', 'Beginner',
    'Padding is the space inside an element between content and border, while margin is the space outside the border separating it from neighbors.',
    ['Both accept one to four values in the order top, right, bottom, left. margin: 0 auto horizontally centers a block with a set width.',
     'Padding takes the element background, margins are always transparent. Logical properties such as margin-inline and padding-block adapt to writing direction.'],
    ['css', `margin: 10px 20px;           /* vertical | horizontal */
padding: 8px 12px 16px 12px; /* top right bottom left */
margin-inline: auto;`],
    ['css', `.card {
  max-width: 320px;
  margin-inline: auto;   /* centered */
  padding: 20px 24px;
  background: #F4F6FA;
}`],
    'A grey card of up to 320px centered horizontally with comfortable inner spacing.',
    ['Using margin to create space that should be padding, so clickable area is too small.', 'Negative margins used to patch layout bugs.'],
    ['Use a spacing scale (4, 8, 16, 24, 32).', 'Prefer gap for spacing between items.'],
    ['Padding is inside, margin is outside.', 'margin-inline: auto centers a block.'],
    { previewHtml: '<div class="card">Centered card with padding</div>' }),

  t('Borders and Shadows', 'Beginner',
    'border draws an outline around the box, border-radius rounds its corners and box-shadow adds depth without affecting layout.',
    ['The border shorthand takes width, style and color. box-shadow takes x offset, y offset, blur, spread and color, and several shadows can be comma-separated.',
     'Shadows do not take up space, so they will not push neighbors. outline is similar to border but also does not affect layout and is used for focus rings.'],
    ['css', `border: 1px solid #CBD5E1;
border-radius: 16px;
box-shadow: 0 4px 12px rgb(11 27 58 / 0.12);`],
    ['css', `.panel {
  border: 1px solid #DCE6FF;
  border-radius: 16px;
  box-shadow: 0 1px 2px rgb(11 27 58 / 0.06),
              0 8px 24px rgb(11 27 58 / 0.10);
  padding: 24px;
}`],
    'A rounded panel with a thin blue border and a soft layered shadow.',
    ['Very dark, heavy shadows that look dated.', 'Using border for focus rings, which shifts layout.'],
    ['Layer a tight and a soft shadow for realism.', 'Keep radii consistent across components.'],
    ['Shadows do not affect layout.', 'Layered shadows look more natural.'],
    { previewHtml: '<div class="panel">Panel with border and shadow</div>' }),

  t('Display Properties', 'Beginner',
    'The display property decides how an element generates boxes: block, inline, inline-block, flex, grid or none.',
    ['Block elements take the full width and start on a new line, inline elements flow with text and ignore width and height, inline-block flows like text but accepts dimensions.',
     'display: none removes an element from layout and the accessibility tree, while visibility: hidden hides it but keeps its space.'],
    ['css', `display: block | inline | inline-block | flex | grid | none;`],
    ['css', `.tag {
  display: inline-block;
  padding: 4px 10px;
  margin-right: 6px;
  background: #EEF3FF;
  border-radius: 8px;
}
.hidden { display: none; }`],
    'Tags sit in a row like text but keep their padding and height; elements with .hidden disappear completely.',
    ['Setting width on an inline element and expecting it to work.', 'Using display: none for content that should be read by screen readers.'],
    ['Use flex or grid for layout instead of inline-block hacks.', 'Use the hidden attribute for toggled content.'],
    ['Display controls box type.', 'none removes the element, visibility keeps the space.'],
    { previewHtml: '<span class="tag">HTML</span><span class="tag">CSS</span><span class="tag">JS</span>' }),

  t('Positioning', 'Intermediate',
    'The position property (static, relative, absolute, fixed, sticky) controls how an element is placed relative to its normal position or ancestors.',
    ['relative keeps the element in flow but allows offsets and creates a reference for absolute children. absolute removes the element from flow and positions it against the nearest positioned ancestor.',
     'fixed positions against the viewport and sticky toggles between relative and fixed based on scroll, which is ideal for table headers and sidebars.'],
    ['css', `position: relative | absolute | fixed | sticky;
top: 0; right: 0; bottom: 0; left: 0;`],
    ['css', `.wrapper { position: relative; }
.badge {
  position: absolute;
  top: -8px;
  right: -8px;
}
.header { position: sticky; top: 0; }`],
    'The badge sits in the top-right corner of its wrapper; the header sticks to the top while scrolling.',
    ['Forgetting position: relative on the parent so the badge attaches to the page.', 'Overusing absolute positioning for page layout.'],
    ['Use flex or grid for layout and absolute only for overlays.', 'Add a top offset to sticky elements.'],
    ['absolute is relative to the nearest positioned ancestor.', 'sticky mixes relative and fixed behavior.'],
    { previewHtml: '<div class="wrapper" style="width:140px;padding:16px;border:1px solid #cbd5e1;margin:12px;"><div class="badge" style="background:#2457F5;color:#fff;border-radius:99px;padding:2px 8px;font-size:12px">3</div>Inbox</div>' }),

  t('Flexbox', 'Intermediate',
    'Flexbox is a one-dimensional layout model that distributes space and aligns items along a main axis and a cross axis.',
    ['Setting display: flex on a container turns children into flex items. flex-direction picks the main axis, justify-content aligns along it, align-items aligns across it, and gap sets spacing.',
     'On items, flex-grow, flex-shrink and flex-basis (shorthand flex) control how they share free space. flex-wrap lets items wrap onto new lines.'],
    ['css', `.container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}
.item { flex: 1 1 200px; }`],
    ['css', `.nav {
  display: flex;
  align-items: center;
  gap: 12px;
}
.nav .spacer { flex: 1; }   /* pushes items apart */`],
    'Navigation items line up in a row, vertically centered, with the last item pushed to the far end.',
    ['Using justify-content when you meant align-items (axes are swapped in column direction).', 'Forgetting min-width: 0 so long text overflows flex items.'],
    ['Use gap instead of margins.', 'Use flex-wrap for responsive rows.'],
    ['Flexbox is one-dimensional.', 'justify-content follows the main axis, align-items the cross axis.'],
    { demo: 'flexbox', previewHtml: '<div class="nav"><strong>Logo</strong><span class="spacer"></span><a href="#">Docs</a><a href="#">Blog</a></div>' }),

  t('CSS Grid', 'Intermediate',
    'CSS Grid is a two-dimensional layout system that places items into rows and columns.',
    ['Define columns and rows with grid-template-columns and grid-template-rows. The fr unit shares free space, repeat() avoids repetition and minmax() sets flexible bounds.',
     'repeat(auto-fit, minmax(220px, 1fr)) builds a responsive card grid with no media queries. Items can span tracks using grid-column and grid-row, or be placed with named areas.'],
    ['css', `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
.wide { grid-column: span 2; }`],
    ['css', `.layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-areas:
    "sidebar main";
  gap: 24px;
}
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }`],
    'A fixed-width sidebar next to a flexible main column with a 24px gap.',
    ['Using grid for simple one-row alignment where flexbox is simpler.', 'Hard-coding pixel columns that break on mobile.'],
    ['Use auto-fit and minmax for responsive grids.', 'Combine grid for page layout and flex for components.'],
    ['Grid is two-dimensional.', 'fr, repeat and minmax create flexible tracks.'],
    { demo: 'grid', previewHtml: '<div class="layout"><div class="sidebar" style="background:#EEF3FF;padding:12px">Sidebar</div><div class="main" style="background:#F4F6FA;padding:12px">Main content</div></div>' }),

  t('Responsive Design', 'Intermediate',
    'Responsive design makes layouts adapt to any screen size using fluid grids, flexible media and media queries.',
    ['Start with a mobile-first approach: write base styles for small screens and add min-width media queries for larger ones. Use relative units and max-width: 100% on media.',
     'Always include the viewport meta tag. Container queries let a component respond to its own container rather than the whole viewport.'],
    ['css', `img { max-width: 100%; height: auto; }
.cards { display: grid; gap: 16px; }
@media (min-width: 768px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}`],
    ['css', `.container {
  width: min(100% - 2rem, 1100px);
  margin-inline: auto;
}
.cards { display: grid; gap: 1rem; }
@media (min-width: 640px)  { .cards { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .cards { grid-template-columns: repeat(3, 1fr); } }`],
    'One column on phones, two on tablets and three on desktops inside a centered container.',
    ['Designing only for desktop and shrinking later.', 'Fixed pixel widths on containers.'],
    ['Design mobile-first.', 'Test at real device widths, not just breakpoints.'],
    ['Fluid layouts plus breakpoints make responsive pages.', 'Mobile-first CSS stays simpler.']),

  t('Media Queries', 'Intermediate',
    'Media queries apply CSS conditionally based on viewport width, orientation, color scheme, motion preference and more.',
    ['Width queries are the most common, but preference queries are powerful: prefers-color-scheme for dark mode, prefers-reduced-motion for accessibility and hover for touch devices.',
     'Use range syntax such as (width >= 768px) in modern browsers, or classic min-width and max-width. Queries can be combined with and, or and not.'],
    ['css', `@media (min-width: 768px) { ... }
@media (prefers-color-scheme: dark) { ... }
@media (prefers-reduced-motion: reduce) { ... }`],
    ['css', `body { background: white; color: #0B1B3A; }

@media (prefers-color-scheme: dark) {
  body { background: #0B1220; color: #E2E8F0; }
}
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; }
}`],
    'The page switches to a dark palette when the operating system uses dark mode and disables animation for users who ask for reduced motion.',
    ['Ignoring prefers-reduced-motion.', 'Mixing min-width and max-width queries inconsistently.'],
    ['Pick one direction (mobile-first) and stay consistent.', 'Respect user preference queries.'],
    ['Media queries react to device and user preferences.', 'Always respect reduced-motion.']),

  t('Pseudo Classes', 'Intermediate',
    'Pseudo-classes select elements based on state or position, such as :hover, :focus, :checked, :first-child and :nth-child().',
    ['State pseudo-classes respond to user interaction (:hover, :focus-visible, :active, :disabled, :checked), while structural ones target position in the tree (:first-child, :last-child, :nth-child(2n)).',
     ':focus-visible shows focus rings only for keyboard users. :not(), :is() and :has() combine with others for powerful, JavaScript-free styling.'],
    ['css', `a:hover { }
input:focus-visible { }
li:nth-child(odd) { }
li:not(:last-child) { }`],
    ['css', `.btn {
  background: #2457F5; color: white;
  padding: 10px 16px; border-radius: 10px;
}
.btn:hover { background: #1B45D1; }
.btn:focus-visible { outline: 3px solid #8EAEFF; outline-offset: 2px; }
li:nth-child(even) { background: #F4F6FA; }`],
    'The button darkens on hover and shows a focus ring on keyboard focus; alternating list rows are shaded.',
    ['Removing outline for :focus without replacing it.', 'Relying on :hover for essential actions on touch devices.'],
    ['Use :focus-visible for focus rings.', 'Wrap hover styles in @media (hover: hover) when needed.'],
    ['Pseudo-classes match state and position.', ':focus-visible is keyboard friendly.'],
    { previewHtml: '<button class="btn">Hover me</button><ul style="margin-top:12px"><li>One</li><li>Two</li><li>Three</li><li>Four</li></ul>' }),

  t('Pseudo Elements', 'Intermediate',
    'Pseudo-elements style a specific part of an element or insert generated content, such as ::before, ::after, ::first-line and ::placeholder.',
    ['::before and ::after create extra boxes inside an element and require the content property, even if it is an empty string. They are popular for decorative icons, badges and clearfix.',
     'Other pseudo-elements include ::marker for list bullets, ::selection for highlighted text and ::first-letter for drop caps. They use a double colon.'],
    ['css', `.el::before { content: "→ "; }
.el::after  { content: ""; display: block; }
::selection { background: #DCE6FF; }`],
    ['css', `.external::after {
  content: " ↗";
  font-size: 0.8em;
  color: #2457F5;
}
.quote::before {
  content: "“";
  font-size: 2rem;
  color: #8EAEFF;
}`],
    'External links get a small arrow after the text, and quotes get a large decorative opening quote mark.',
    ['Forgetting the content property so nothing renders.', 'Putting essential text in generated content, which screen readers may skip.'],
    ['Use pseudo-elements for decoration only.', 'Use two colons for pseudo-elements.'],
    ['Pseudo-elements style parts of elements or add generated content.', 'content is required for ::before and ::after.'],
    { previewHtml: '<p><a class="external" href="#">External link</a></p><p class="quote">A decorative quote</p>' }),

  t('Transitions', 'Intermediate',
    'Transitions animate smoothly between two states of a property over a duration.',
    ['Define transition-property, transition-duration, transition-timing-function and transition-delay, or use the transition shorthand. They fire when a property changes, for example on hover.',
     'Animate cheap properties like transform and opacity, which the browser can run on the GPU. Avoid animating layout properties such as width or top.'],
    ['css', `transition: transform 200ms ease, box-shadow 200ms ease;`],
    ['css', `.card {
  transition: transform 200ms ease, box-shadow 200ms ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgb(11 27 58 / 0.15);
}`],
    'On hover the card lifts upward smoothly and its shadow grows over 200 milliseconds.',
    ['Using transition: all, which animates unexpected properties.', 'Animating width, height or top, causing layout work.'],
    ['Keep UI transitions between 150 and 300ms.', 'Respect prefers-reduced-motion.'],
    ['Transitions animate state changes.', 'Prefer transform and opacity.'],
    { previewHtml: '<div class="card" style="padding:20px;border:1px solid #DCE6FF;border-radius:12px;width:200px;margin:16px">Hover over this card</div>' }),

  t('Animations', 'Intermediate',
    'CSS animations use @keyframes to define multi-step motion that can run automatically, loop and reverse.',
    ['@keyframes names a sequence of states from 0% to 100% (or from and to). The animation shorthand sets name, duration, timing function, delay, iteration count, direction and fill mode.',
     'Animations can run without user interaction, so use them sparingly for loaders and feedback, and disable or reduce them for users who prefer reduced motion.'],
    ['css', `@keyframes name {
  from { opacity: 0; }
  to   { opacity: 1; }
}
.el { animation: name 600ms ease-out both; }`],
    ['css', `@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.15); }
}
.dot {
  width: 16px; height: 16px; border-radius: 50%;
  background: #2457F5;
  animation: pulse 1.2s ease-in-out infinite;
}`],
    'A blue dot that continuously grows and shrinks.',
    ['Animating many elements at once and hurting performance.', 'No fallback for users who prefer reduced motion.'],
    ['Use transform and opacity.', 'Provide a reduced-motion alternative.'],
    ['@keyframes defines the steps; animation applies them.', 'Use motion purposefully.'],
    { previewHtml: '<div class="dot" style="margin:20px"></div>' }),

  t('CSS Variables', 'Intermediate',
    'CSS custom properties (variables) store reusable values declared with --name and read with var(--name).',
    ['Variables follow the cascade and inheritance, so you can override them on any element. Declaring tokens on :root and changing them in a theme class is the standard way to implement dark mode.',
     'Unlike preprocessor variables they exist at runtime, so JavaScript can read and change them. var() accepts a fallback as its second argument.'],
    ['css', `:root { --brand: #2457F5; }
.btn { background: var(--brand, blue); }`],
    ['css', `:root {
  --bg: #ffffff;
  --text: #0B1B3A;
  --brand: #2457F5;
}
.dark {
  --bg: #0B1220;
  --text: #E2E8F0;
}
body { background: var(--bg); color: var(--text); }
a { color: var(--brand); }`],
    'Switching the .dark class on a parent swaps the entire color theme because every rule reads the variables.',
    ['Typos in variable names, which result in invalid values.', 'Storing complete property values when only a part needs to change.'],
    ['Name variables by purpose (--color-text), not value.', 'Define design tokens once on :root.'],
    ['Variables are dynamic and cascade.', 'They power theming.']),

  t('Specificity', 'Advanced',
    'Specificity is the scoring system that decides which of several conflicting CSS rules applies to an element.',
    ['Inline styles beat ids, ids beat classes, attributes and pseudo-classes, and these beat element selectors. When specificity ties, the later rule in source order wins.',
     'Keep specificity low and flat. :where() has zero specificity, :is() takes its most specific argument, and cascade layers (@layer) let you control order explicitly.'],
    ['css', `p            /* 0,0,1 */
.note        /* 0,1,0 */
#intro       /* 1,0,0 */
p.note:hover /* 0,2,1 */`],
    ['css', `p { color: black; }
.note { color: #2457F5; }           /* beats p */
p.note { color: navy; }             /* beats .note */
:where(.note) { color: red; }       /* zero specificity, loses */`],
    'A paragraph with class note shows navy text because p.note has the highest specificity here.',
    ['Reaching for !important to fix a specificity battle.', 'Chaining many selectors to win overrides.'],
    ['Use single class selectors.', 'Use @layer to organize third-party and base styles.'],
    ['Specificity order: inline, id, class, element.', 'Equal specificity: the last rule wins.'],
    { previewHtml: '<p class="note">This text is styled by the most specific rule.</p>' }),

  t('Z-index', 'Advanced',
    'z-index controls the stacking order of positioned elements along the z-axis, but only within the same stacking context.',
    ['z-index works on positioned elements and on flex or grid items. A higher value is painted above a lower one in the same stacking context.',
     'New stacking contexts are created by position with z-index, opacity below 1, transform, filter and isolation: isolate. A child can never escape its parent context, which is why huge z-index values often fail.'],
    ['css', `.modal   { position: fixed; z-index: 100; }
.overlay { position: fixed; z-index: 99; }
.wrapper { isolation: isolate; }`],
    ['css', `:root {
  --z-dropdown: 10;
  --z-sticky: 20;
  --z-overlay: 90;
  --z-modal: 100;
}
.header { position: sticky; top: 0; z-index: var(--z-sticky); }`],
    'The sticky header stays above page content but below overlays and modals because of the defined scale.',
    ['Escalating z-index to 9999 instead of finding the stacking context.', 'Applying z-index to non-positioned elements.'],
    ['Define a z-index scale with variables.', 'Use isolation: isolate for component boundaries.'],
    ['Stacking contexts limit z-index.', 'Use a small scale of named layers.']),

  t('CSS Units', 'Beginner',
    'CSS units express lengths: absolute (px), font-relative (em, rem, ch), viewport-relative (vw, vh, dvh) and percentages.',
    ['rem is relative to the root font size, which respects user settings, while em is relative to the element font size and compounds when nested. vw and vh scale with the viewport, and dvh accounts for mobile browser toolbars.',
     'Use px for borders and hairlines, rem for type and spacing, % and fr for fluid layout, and ch for text width.'],
    ['css', `font-size: 1rem;      /* root relative */
width: 50%;           /* parent relative */
height: 100dvh;       /* dynamic viewport */
max-width: 65ch;      /* character width */`],
    ['css', `html { font-size: 100%; }
.title { font-size: 2rem; margin-bottom: 0.5em; }
.hero  { min-height: 60dvh; padding: 4rem 1rem; }
.text  { max-width: 65ch; }`],
    'Heading and spacing scale with the root font size; the hero fills 60% of the visible height.',
    ['Setting html font-size in px.', 'Using 100vh for full-screen mobile layouts (use dvh).'],
    ['Use rem for typography.', 'Use ch for readable line length.'],
    ['rem and em scale with font size.', 'dvh fixes mobile viewport issues.']),

  t('Modern CSS Features', 'Advanced',
    'Modern CSS adds container queries, :has(), nesting, cascade layers, subgrid, aspect-ratio, color-mix() and logical properties.',
    ['Native nesting removes the need for a preprocessor in many cases, container queries let components adapt to their container and aspect-ratio keeps media proportional.',
     'Cascade layers (@layer) create explicit ordering of style groups and color-mix() blends colors in CSS. Check browser support tables before relying on very new features.'],
    ['css', `.card {
  container-type: inline-size;
  aspect-ratio: 16 / 9;
  & .title { font-size: 1.25rem; }
}
@container (min-width: 400px) { .card .title { font-size: 1.5rem; } }`],
    ['css', `@layer base, components;
@layer base { a { color: #2457F5; } }
@layer components {
  .link { color: color-mix(in srgb, #2457F5 70%, black); }
}
.thumb { aspect-ratio: 4 / 3; object-fit: cover; }`],
    'The .link keeps a darker blue regardless of source order because the components layer wins over base.',
    ['Using very new features without checking support.', 'Over-nesting selectors so specificity grows.'],
    ['Use @supports for progressive enhancement.', 'Limit nesting to two or three levels.'],
    ['Modern CSS reduces the need for JavaScript and preprocessors.', 'Layers and container queries make CSS more modular.']),
];
