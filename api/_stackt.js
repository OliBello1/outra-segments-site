// Outra × Stackt sections for /signature-segments/Stackt.
//
// The Stackt alias in api/render.js reuses the DirectMail page (header, Outra
// x direct mail section, trusted brands) and swaps two sections via postRender:
//   - g-search: the category guide gives way to five signature audience cards —
//     tenure first, then move timing. Built with the template's own card-*
//     classes so they match the cards elsewhere on the site. No audience sizes
//     (there are none for the move-timing windows) and no channel logos on the
//     back (this is a direct-mail page).
//   - g-commercials: the slider/ROI pricing gives way to a fixed proposal table
//     that reads top-down: deliverables, then total value, commitment price and
//     the saving last.
//
// Plain JS with no requires so a local mock can load it with <script src>.

const STK_ASSET_BASE = 'https://outra.vip/';

const STK_AUDIENCES = [
  { name: 'Renters', cat: 'household', image: 'Renters.png',
    definition: 'Renting their primary residence.' },
  { name: 'Homeowners', cat: 'household', image: 'Owner-Occupied Homes.png',
    definition: 'Own and live in their primary residence.' },
  { name: '6 weeks from moving', cat: 'homemovers', image: 'Move Intent.png',
    definition: 'Around six weeks from moving day, identified from property transaction signals.' },
  { name: '4 weeks from moving', cat: 'homemovers', image: 'Moving.png',
    definition: 'Around four weeks from moving day, identified from property transaction signals.' },
  { name: 'Just moved', note: 'First 3 months post move', cat: 'homemovers', image: 'Just Moved.png',
    definition: 'Completed a home move within the last 3 months.' },
];

const STK_CATS = {
  household: { label: 'Household', suit: '♦' },
  homemovers: { label: 'Home Movers', suit: '♠' },
};

// One row per deliverable: short title, what's included (one line each), then
// a price per column. `null` = "Included".
const STK_COLUMNS = ['20k', '30k'];
const STK_DELIVERABLES = [
  { title: 'HubSpot enrichment & integration',
    notes: ['Full enrichment of 40k HubSpot records', 'Outra 360 customer analysis', 'API integration with live enrichment', '£5k per month for 3 months'],
    values: ['£15,000', '£15,000'] },
  { title: 'Direct mail',
    notes: ['Bespoke audiences for acquisition and CRM reactivation', 'Print and postage'],
    values: ['£24,000', '£35,000'] },
  { title: 'Campaign strategy',
    notes: ['Audience selection and performance analysis'],
    values: [null, null] },
  { title: 'Performance check-ins',
    notes: ['Fortnightly with Charlie, our Head of Performance', 'For the first 3 months'],
    values: [null, null] },
];
const STK_TOTALS = {
  value: ['£39,000', '£50,000'],
  price: ['£30,000', '£40,000'],
  saving: ['£9,000', '£10,000'],
};

const STK_CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';

function stkEscape(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const STK_CSS = ''
  + '<style>\n'
  // ── Audiences ──
  + '.stk-audiences { background: var(--bg-cool); padding: 80px 0; }\n'
  + '.stk-aud-inner { max-width: 1300px; margin: 0 auto; padding: 0 48px; }\n'
  + '.stk-audiences .category-guide-sub { margin-bottom: 40px; }\n'
  + '.stk-aud-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px; }\n'
  + '.stk-aud-grid .card-wrapper.has-card-image { height: 345px; }\n'
  // Room for a two-line name + note, so every image and button lines up.
  + '.stk-aud-grid .card-body { min-height: 73px; }\n'
  + '.stk-aud-note { margin-top: 4px; font-size: 12px; font-weight: 600; color: var(--text-muted); }\n'
  + '.stk-audiences .dm-audience-cta { margin-top: 48px; }\n'
  // ── Commercials ──
  // Four columns: deliverable | what's included | 20k | 30k. Titles and prices
  // share a size and line-height so each row's first lines sit level.
  + '.stk-com-inner { max-width: 1060px; margin: 0 auto; }\n'
  + '.stk-com-card { background: #fff; border-radius: 18px; padding: 8px 36px 28px;'
  +   ' box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.45); color: #14143c; }\n'
  + '.stk-com-table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }\n'
  + '.stk-com-table th, .stk-com-table td { padding: 22px 0; vertical-align: top; text-align: left; }\n'
  + '.stk-com-table .stk-com-title { width: 25%; padding-right: 28px; font-size: 16px; font-weight: 700; line-height: 1.45; }\n'
  + '.stk-com-table .stk-com-notes-cell { padding-right: 24px; }\n'
  + '.stk-com-table .stk-com-num { width: 136px; padding-left: 16px; text-align: right; white-space: nowrap; }\n'
  + '.stk-com-table thead th { padding: 22px 0 14px; font-size: 11px; font-weight: 700; letter-spacing: 0.7px;'
  +   ' text-transform: uppercase; color: rgba(20, 24, 60, 0.45); vertical-align: bottom; }\n'
  + '.stk-com-vol { display: block; margin-bottom: 2px; font-size: 22px; font-weight: 800; letter-spacing: -0.4px;'
  +   ' text-transform: none; color: #14143c; }\n'
  + '.stk-com-table tbody td { border-top: 1px solid rgba(20, 24, 60, 0.08); }\n'
  + '.stk-com-table tbody tr:first-child td { border-top-color: rgba(20, 24, 60, 0.16); }\n'
  + '.stk-com-table tbody .stk-com-num { font-size: 16px; font-weight: 700; line-height: 1.45; }\n'
  + '.stk-com-notes { margin: 0; padding: 0; list-style: none; font-size: 14px; line-height: 1.5; color: rgba(20, 24, 60, 0.66); }\n'
  + '.stk-com-notes li { position: relative; padding-left: 14px; }\n'
  + '.stk-com-notes li + li { margin-top: 3px; }\n'
  + '.stk-com-notes li::before { content: ""; position: absolute; left: 0; top: 0.62em; width: 5px; height: 5px;'
  +   ' border-radius: 50%; background: rgba(20, 24, 60, 0.2); }\n'
  + '.stk-com-incl { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 600;'
  +   ' color: rgba(20, 24, 60, 0.6); }\n'
  + '.stk-com-incl svg { width: 14px; height: 14px; fill: none; stroke: #3DB39E; stroke-width: 2.2;'
  +   ' stroke-linecap: round; stroke-linejoin: round; }\n'
  // Totals: value (quiet) → commitment price (beige surface) → saving.
  + '.stk-com-table tfoot td { padding: 14px 0; font-size: 15px; line-height: 1.45; vertical-align: middle; }\n'
  + '.stk-com-table tfoot tr:first-child td { border-top: 1px solid rgba(20, 24, 60, 0.16); padding-top: 22px; }\n'
  + '.stk-com-value td { color: rgba(20, 24, 60, 0.6); font-weight: 600; }\n'
  + '.stk-com-price td { background: rgba(240, 226, 196, 0.38); font-weight: 800; }\n'
  + '.stk-com-price td:first-child { padding-left: 18px; border-radius: 12px 0 0 12px; }\n'
  + '.stk-com-price td:last-child { padding-right: 18px; border-radius: 0 12px 12px 0; }\n'
  + '.stk-com-price .stk-com-num { font-size: 24px; letter-spacing: -0.4px; }\n'
  + '.stk-com-saving td { font-weight: 700; }\n'
  + '.stk-com-saving .stk-com-num span { display: inline-block; padding: 3px 10px; border-radius: 100px;'
  +   ' background: rgba(61, 179, 158, 0.12); color: #2a8f7d; }\n'
  // Header wordmark: 38px (the renderer's inline height) makes the Stackt
  // letters ~25% taller than Outra's; 30px matches them. Phones already shrink
  // both logos, so this only applies above that breakpoint.
  + '@media (min-width: 761px) {\n'
  + '  .site-header .logo-partner-img { height: 30px !important; }\n'
  + '}\n'
  + '@media (max-width: 1100px) {\n'
  + '  .stk-aud-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n'
  + '}\n'
  + '@media (max-width: 760px) {\n'
  + '  .stk-audiences { padding: 56px 0; }\n'
  + '  .stk-aud-inner { padding: 0 16px; }\n'
  + '  .stk-aud-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }\n'
  + '  .stk-aud-grid .card-wrapper.has-card-image { height: 325px; }\n'
  // Narrow cards: tag + name drop below the Activate pill and take the full width.
  + '  .stk-aud-grid .card-body { padding-top: 40px; min-height: 118px; }\n'
  + '  .stk-aud-grid .card-name { padding-right: 0; }\n'
  + '  .stk-com-card { padding: 4px 18px 18px; border-radius: 14px; }\n'
  // Each deliverable stacks over its two prices, labelled per column.
  + '  .stk-com-table thead { display: none; }\n'
  + '  .stk-com-table tr { display: grid; grid-template-columns: 1fr 1fr; column-gap: 12px; }\n'
  + '  .stk-com-table th, .stk-com-table td { padding: 0; }\n'
  + '  .stk-com-table tr > :first-child { grid-column: 1 / -1; padding: 16px 0 10px; }\n'
  + '  .stk-com-table .stk-com-title { width: auto; padding: 18px 0 6px; }\n'
  + '  .stk-com-table .stk-com-notes-cell { grid-column: 1 / -1; padding: 0 0 14px; }\n'
  + '  .stk-com-table .stk-com-num { width: auto; padding: 0 0 16px; text-align: left; }\n'
  + '  .stk-com-table .stk-com-num::before { content: attr(data-label); display: block; margin-bottom: 2px; font-size: 11px;'
  +   ' font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; color: rgba(20, 24, 60, 0.45); }\n'
  + '  .stk-com-table tbody tr { border-top: 1px solid rgba(20, 24, 60, 0.08); }\n'
  + '  .stk-com-table tbody tr:first-child { border-top: 0; }\n'
  + '  .stk-com-table tbody td { border-top: 0; }\n'
  + '  .stk-com-table tfoot tr:first-child { border-top: 1px solid rgba(20, 24, 60, 0.16); }\n'
  + '  .stk-com-table tfoot tr:first-child td { border-top: 0; padding-top: 0; }\n'
  + '  .stk-com-table tfoot tr:first-child > :first-child { padding-top: 18px; }\n'
  + '  .stk-com-price { background: rgba(240, 226, 196, 0.38); border-radius: 12px; padding: 0 14px; margin: 4px -14px; }\n'
  + '  .stk-com-price td, .stk-com-price td:first-child, .stk-com-price td:last-child { background: none; border-radius: 0; padding-left: 0; padding-right: 0; }\n'
  + '  .stk-com-price .stk-com-num { font-size: 22px; }\n'
  + '}\n'
  + '</style>\n';

// Mirrors buildCardHTML in builder-template.html, minus the size bar and the
// channel logos.
function stkCardHtml(a) {
  const c = STK_CATS[a.cat];
  const name = stkEscape(a.name);
  const img = STK_ASSET_BASE + encodeURIComponent(a.image);
  const activate = 'event.stopPropagation();document.getElementById(\'cta-section\').scrollIntoView({behavior:\'smooth\'})';
  return ''
    + '<div class="card-wrapper has-card-image">'
    +   '<a class="card-activate-btn ' + a.cat + '" onclick="' + activate + '">Activate</a>'
    +   '<div class="card-inner">'
    +     '<div class="card-front has-image">'
    +       '<div class="card-top-stripe ' + a.cat + '"></div>'
    +       '<div class="card-suit card-suit-tl">' + c.suit + '</div>'
    +       '<div class="card-suit card-suit-br">' + c.suit + '</div>'
    +       '<div class="card-body">'
    +         '<div class="card-cat-tag ' + a.cat + '">' + c.label + '</div>'
    +         '<div class="card-name">' + name + '</div>'
    +         (a.note ? '<div class="stk-aud-note">' + stkEscape(a.note) + '</div>' : '')
    +       '</div>'
    +       '<div class="card-image-wrap"><img src="' + img + '" alt="' + name + '" class="card-image" loading="lazy"></div>'
    +       '<div class="card-info-row">'
    +         '<a class="card-info-btn" onclick="event.stopPropagation();this.closest(\'.card-wrapper\').classList.add(\'flipped\')">See more info</a>'
    +       '</div>'
    +     '</div>'
    +     '<div class="card-back">'
    +       '<div class="card-back-stripe ' + a.cat + '"></div>'
    +       '<div class="card-back-body">'
    +         '<div class="card-back-cat ' + a.cat + '">' + c.label + '</div>'
    +         '<div class="card-back-name">' + name + '</div>'
    +         '<div class="card-back-definition">' + stkEscape(a.definition) + '</div>'
    +         '<div class="card-back-footer">'
    +           '<a class="card-info-btn card-info-btn--back" onclick="event.stopPropagation();this.closest(\'.card-wrapper\').classList.remove(\'flipped\')">&#8592; Back</a>'
    +         '</div>'
    +       '</div>'
    +     '</div>'
    +   '</div>'
    + '</div>';
}

// `cta` closes the section; it must carry id="cta-section" for "Activate".
function buildAudiencesSection(cta) {
  return ''
    + '<section class="stk-audiences">\n'
    + '  <div class="stk-aud-inner">\n'
    + '    <h2 class="category-guide-title">Example Stackt signals and audiences we could tap into</h2>\n'
    + '    <p class="category-guide-sub">Reach renters and homeowners at the moments that matter in their move.</p>\n'
    + '    <div class="stk-aud-grid">' + STK_AUDIENCES.map(stkCardHtml).join('') + '</div>\n'
    + '  </div>\n'
    + (cta || '')
    + '</section>\n';
}

function stkNumCells(values) {
  return values.map((v, i) => '<td class="stk-com-num" data-label="' + STK_COLUMNS[i] + ' mailers">'
    + (v === null ? '<span class="stk-com-incl">' + STK_CHECK + 'Included</span>' : stkEscape(v)) + '</td>').join('');
}

// Totals have no notes, so the label spans the first two columns.
function stkTotalRow(cls, label, values, wrap) {
  return '<tr class="' + cls + '"><td colspan="2">' + label + '</td>'
    + values.map((v, i) => '<td class="stk-com-num" data-label="' + STK_COLUMNS[i] + ' mailers">'
      + (wrap ? '<span>' + v + '</span>' : v) + '</td>').join('')
    + '</tr>';
}

// `cta` closes the section.
function buildCommercialsSection(cta) {
  const head = STK_COLUMNS.map((c) => '<th class="stk-com-num" scope="col"><span class="stk-com-vol">' + c + '</span>mailers</th>').join('');
  const rows = STK_DELIVERABLES.map((d) => '<tr>'
    + '<td class="stk-com-title">' + stkEscape(d.title) + '</td>'
    + '<td class="stk-com-notes-cell"><ul class="stk-com-notes">' + d.notes.map((n) => '<li>' + stkEscape(n) + '</li>').join('') + '</ul></td>'
    + stkNumCells(d.values) + '</tr>').join('');
  return ''
    + '<section class="prop-commercials">\n'
    + '  <div class="stk-com-inner">\n'
    + '    <div class="prop-commercials-header"><h2 class="prop-commercials-title">Commercials</h2></div>\n'
    + '    <div class="stk-com-card">\n'
    + '      <table class="stk-com-table">\n'
    + '        <thead><tr><th scope="col">Deliverable</th><th scope="col">What’s included</th>' + head + '</tr></thead>\n'
    + '        <tbody>' + rows + '</tbody>\n'
    + '        <tfoot>'
    +            stkTotalRow('stk-com-value', 'Total programme value', STK_TOTALS.value)
    +            stkTotalRow('stk-com-price', 'Year-end commitment price', STK_TOTALS.price)
    +            stkTotalRow('stk-com-saving', 'Saving', STK_TOTALS.saving, true)
    + '        </tfoot>\n'
    + '      </table>\n'
    + '    </div>\n'
    + '  </div>\n'
    + (cta || '')
    + '</section>\n';
}

// Swap a rendered SEC_START/SEC_END block's contents, keeping the markers.
// `keepHidden` leaves the original in the DOM, hidden, so template scripts
// that look its elements up still initialise.
function stkReplaceSection(html, id, content, keepHidden) {
  const re = new RegExp('(<!--\\s*SEC_START:' + id + '\\s*-->)([\\s\\S]*?)(<!--\\s*SEC_END:' + id + '\\s*-->)');
  return html.replace(re, (m, start, block, end) => start + '\n'
    + (keepHidden ? '<div hidden style="display:none;">' + block + '</div>\n' : '')
    + content + end);
}

// ctas: { audiences, pricing } — HTML for the two closing CTAs.
function applyStacktSections(html, ctas) {
  const c = ctas || {};
  const out = stkReplaceSection(html, 'g-search', buildAudiencesSection(c.audiences), true);
  return stkReplaceSection(out, 'g-commercials', buildCommercialsSection(c.pricing), false)
    .replace('</head>', () => STK_CSS + '</head>');
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { buildAudiencesSection, buildCommercialsSection, applyStacktSections };
}
