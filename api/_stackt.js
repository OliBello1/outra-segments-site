// Outra × Stackt sections for /signature-segments/Stackt.
//
// The Stackt alias in api/render.js reuses the DirectMail page (header, Outra
// x direct mail section, trusted brands) and swaps two sections via postRender:
//   - g-search: the category guide gives way to five signature audience cards —
//     tenure first, then move timing. Built with the template's own card-*
//     classes so they match the cards elsewhere on the site. No audience sizes
//     (there are none for the move-timing windows) and no channel logos on the
//     back (this is a direct-mail page).
//   - g-commercials: the slider/ROI pricing gives way to one fixed package that
//     reads top-down: an intro line, the deliverables, then total value,
//     commitment price and saving, with the optional extra mailers last.
//
// Plain JS with no requires so a local mock can load it with <script src>.

const STK_ASSET_BASE = 'https://outra.vip/';

const STK_AUDIENCES = [
  { name: 'Renters', cat: 'household', image: 'Renters.png' },
  { name: 'Homeowners', cat: 'household', image: 'Owner-Occupied Homes.png' },
  { name: '6 weeks from moving', cat: 'homemovers', image: 'Move Intent.png' },
  { name: '4 weeks from moving', cat: 'homemovers', image: 'Moving.png' },
  { name: 'Just moved', note: 'First 3 months post move', cat: 'homemovers', image: 'Just Moved.png' },
];

const STK_CATS = {
  household: { label: 'Household', suit: '♦' },
  homemovers: { label: 'Home Movers', suit: '♠' },
};

// ── Commercials copy ──
const STK_INTRO = 'The intelligence layer, plus a direct mail and retargeting campaign from the end of January onwards, to unlock the next level of growth for Stackt.';
// One row per deliverable: short title, what's included (one line each), price.
// `null` = "Included".
const STK_DELIVERABLES = [
  { title: 'HubSpot enrichment & integration',
    notes: ['Full enrichment of 40k HubSpot records', 'Outra 360 customer analysis', 'API integration with live enrichment', '£5k per month for 3 months'],
    price: '£15,000' },
  { title: 'Direct mail',
    notes: ['20k mailers', 'Bespoke audiences for acquisition and CRM reactivation', 'Print and postage'],
    price: '£24,000' },
  { title: 'Campaign strategy',
    notes: ['Audience selection and performance analysis'],
    price: null },
  { title: 'Performance check-ins',
    notes: ['Fortnightly with Charlie, our Head of Performance', 'For the first 3 months'],
    price: null },
];
const STK_TOTALS = { value: '£39,500', price: '£29,500', saving: '£10,000' };
const STK_ADDON = { lead: 'Need more reach?', text: 'Add another 10k mailers at any point during the campaign for an extra £10,000.' };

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
  + '.stk-aud-grid .card-wrapper { cursor: default; }\n'
  + '.stk-aud-grid .card-wrapper.has-card-image { height: 305px; }\n'
  // Room for a two-line name + note, so every image and button lines up.
  + '.stk-aud-grid .card-body { min-height: 73px; }\n'
  + '.stk-aud-note { margin-top: 4px; font-size: 12px; font-weight: 600; color: var(--text-muted); }\n'
  // ── Commercials ──
  // Three columns: deliverable | what's included | price. Titles and prices
  // share a size and line-height so each row's first lines sit level.
  + '.stk-com-inner { max-width: 1000px; margin: 0 auto; }\n'
  + '.stk-com-intro { max-width: 680px; margin: -12px auto 32px; text-align: center; font-size: 17px; line-height: 1.55;'
  +   ' color: rgba(255, 255, 255, 0.78); }\n'
  + '.stk-com-card { overflow: hidden; background: #fff; border-radius: 18px; padding: 8px 40px 0;'
  +   ' box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.45); color: #14143c; }\n'
  + '.stk-com-table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }\n'
  + '.stk-com-table th, .stk-com-table td { padding: 22px 0; vertical-align: top; text-align: left; }\n'
  + '.stk-com-table .stk-com-title { width: 28%; padding-right: 28px; font-size: 16px; font-weight: 700; line-height: 1.45; }\n'
  + '.stk-com-table .stk-com-notes-cell { padding-right: 24px; }\n'
  + '.stk-com-table .stk-com-num { width: 140px; text-align: right; white-space: nowrap; }\n'
  + '.stk-com-table thead th { padding: 24px 0 14px; font-size: 11px; font-weight: 700; letter-spacing: 0.7px;'
  +   ' text-transform: uppercase; color: rgba(20, 24, 60, 0.45); }\n'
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
  // Totals: value (struck through) → commitment price (beige surface) → saving.
  + '.stk-com-table tfoot td { padding: 14px 0; font-size: 15px; line-height: 1.45; vertical-align: middle; }\n'
  + '.stk-com-table tfoot tr:first-child td { border-top: 1px solid rgba(20, 24, 60, 0.16); padding-top: 22px; }\n'
  + '.stk-com-value td { color: rgba(20, 24, 60, 0.6); font-weight: 600; }\n'
  + '.stk-com-value .stk-com-num { text-decoration: line-through; text-decoration-color: rgba(20, 24, 60, 0.4); }\n'
  + '.stk-com-price td { background: rgba(240, 226, 196, 0.38); font-size: 16px; font-weight: 800; }\n'
  + '.stk-com-price td:first-child { padding-left: 18px; border-radius: 12px 0 0 12px; }\n'
  + '.stk-com-price td:last-child { padding-right: 18px; border-radius: 0 12px 12px 0; }\n'
  + '.stk-com-price .stk-com-num { font-size: 26px; letter-spacing: -0.5px; }\n'
  + '.stk-com-saving td { font-weight: 700; }\n'
  + '.stk-com-saving .stk-com-num span { display: inline-block; padding: 3px 10px; border-radius: 100px;'
  +   ' background: rgba(61, 179, 158, 0.12); color: #2a8f7d; }\n'
  // Optional extra mailers: a quiet full-width strip closing the card.
  + '.stk-com-addon { display: flex; align-items: center; gap: 14px; margin: 14px -40px 0; padding: 18px 40px;'
  +   ' background: rgba(77, 97, 244, 0.05); border-top: 1px solid rgba(20, 24, 60, 0.08);'
  +   ' font-size: 15px; line-height: 1.5; color: rgba(20, 24, 60, 0.75); }\n'
  + '.stk-com-addon strong { color: #14143c; font-weight: 700; }\n'
  + '.stk-com-addon-icon { flex: 0 0 28px; height: 28px; border-radius: 50%; display: flex; align-items: center;'
  +   ' justify-content: center; background: rgba(77, 97, 244, 0.12); color: var(--outra-blue); font-size: 18px;'
  +   ' font-weight: 700; line-height: 1; }\n'
  // ── CRM enrichment (template g-firstparty) ──
  // Its four-column flow needs ~1,430px but only stacks below 1100px, so in
  // between it overflowed the page. Share the width from 1270px (tighter side
  // padding, segmentation column kept at its natural width) and stack below
  // that, copying the template's own sub-1100px rules.
  + '@media (min-width: 1101px) {\n'
  + '  .cust-seg { padding-left: 24px; padding-right: 24px; }\n'
  + '  .csf-col-entry { flex: 0 0 200px; min-width: 0; }\n'
  + '  #csfColEnrich { flex: 1 1 320px; min-width: 0; }\n'
  + '  #csfCol2 { flex: 0 0 340px; min-width: 0; }\n'
  + '  #csfColActivate { flex: 1 1 275px; min-width: 0; }\n'
  + '  .csf-arrow:not(.csf-arrow-fork) { width: 28px; }\n'
  + '  .csf-arrow-fork { width: 34px; }\n'
  + '}\n'
  + '@media (min-width: 1101px) and (max-width: 1269px) {\n'
  + '  .cust-seg { padding-left: 48px; padding-right: 48px; }\n'
  + '  .cust-seg-flow { flex-direction: column; gap: 16px; align-items: center; }\n'
  + '  .cust-seg-flow > * { width: 100%; max-width: 600px; }\n'
  + '  .csf-col-entry, #csfColEnrich, #csfCol2, #csfColActivate { flex: auto; }\n'
  + '  .csf-arrow:not(.csf-arrow-fork) { width: auto; height: 32px; transform: rotate(90deg); }\n'
  + '  .csf-arrow-fork { width: auto !important; height: 32px; align-self: center; }\n'
  + '  .csf-arrow-fork svg { display: none; }\n'
  + '  .csf-arrow-fork::after { content: ""; display: block; width: 2px; height: 20px; background: var(--border-strong);'
  +   ' margin: 0 auto; position: relative; }\n'
  + '  .csf-arrow-fork::before { content: ""; display: block; width: 0; height: 0; border-left: 6px solid transparent;'
  +   ' border-right: 6px solid transparent; border-top: 8px solid var(--border-strong); margin: 0 auto; position: relative; }\n'
  + '}\n'
  // CRM map: OSM's colours knocked back to the site's light grey.
  + '.stk-osm-tiles { filter: grayscale(1) brightness(1.06) contrast(0.82); }\n'
  + '#stkCrmMap .leaflet-control-attribution { font-size: 9px; line-height: 1.4; padding: 0 4px; background: rgba(255, 255, 255, 0.7); }\n'
  + '#stkCrmMap .leaflet-control-attribution a { color: rgba(20, 24, 60, 0.55); }\n'
  // Mailer caption: keep it in the gap left of the front card, wrapping
  // rather than running underneath it.
  + '.dm-mailer .dm-caption { max-width: 36%; text-align: left; line-height: 1.45; }\n'
  // Hero dashboard map: a quiet "Illustrative data" tag at the top right of
  // the map, clear of the recording's own panels (its bottom corners carry the
  // legend and the property count).
  + '.stk-map-label { position: absolute; right: 12px; top: 14%; z-index: 6; padding: 4px 10px; border-radius: 100px;'
  +   ' background: rgba(255, 255, 255, 0.88); box-shadow: 0 1px 4px rgba(20, 24, 60, 0.1); font-size: 11px; font-weight: 600;'
  +   ' letter-spacing: 0.2px; color: rgba(20, 24, 60, 0.6); pointer-events: none; }\n'
  // Headline: the gradient line is display:block at line-height 1.1, so
  // background-clip:text cuts off descenders ("g" in Marketing) without room.
  + '.dm-section .propensity-headline .gradient { padding-bottom: 0.14em; }\n'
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
  + '  .stk-aud-grid .card-wrapper.has-card-image { height: 290px; }\n'
  // Narrow cards: tag + name drop below the Activate pill and take the full width.
  + '  .stk-aud-grid .card-body { padding-top: 40px; min-height: 118px; }\n'
  + '  .stk-aud-grid .card-name { padding-right: 0; }\n'
  + '  .stk-com-intro { margin: -8px auto 24px; font-size: 15px; }\n'
  + '  .stk-com-card { padding: 0 18px; border-radius: 14px; }\n'
  + '  .stk-com-addon { margin: 10px -18px 0; padding: 16px 18px; align-items: flex-start; font-size: 14px; }\n'
  // Each deliverable: title and price on one line, what's included beneath.
  + '  .stk-com-table thead { display: none; }\n'
  + '  .stk-com-table tr { display: grid; grid-template-columns: 1fr auto; column-gap: 12px; align-items: baseline; }\n'
  + '  .stk-com-table th, .stk-com-table td { padding: 0; }\n'
  + '  .stk-com-table .stk-com-title { grid-column: 1; grid-row: 1; width: auto; padding: 18px 0 8px; }\n'
  + '  .stk-com-table .stk-com-num { width: auto; }\n'
  + '  .stk-com-table tbody .stk-com-num { grid-column: 2; grid-row: 1; padding: 18px 0 8px; }\n'
  + '  .stk-com-table .stk-com-notes-cell { grid-column: 1 / -1; grid-row: 2; padding: 0 0 18px; }\n'
  + '  .stk-com-table tbody tr { border-top: 1px solid rgba(20, 24, 60, 0.08); }\n'
  + '  .stk-com-table tbody tr:first-child { border-top: 0; }\n'
  + '  .stk-com-table tbody td { border-top: 0; }\n'
  + '  .stk-com-table tfoot tr { align-items: center; }\n'
  + '  .stk-com-table tfoot td { padding: 10px 0; }\n'
  + '  .stk-com-table tfoot tr:first-child { border-top: 1px solid rgba(20, 24, 60, 0.16); }\n'
  + '  .stk-com-table tfoot tr:first-child td { border-top: 0; padding-top: 18px; }\n'
  + '  .stk-com-price { background: rgba(240, 226, 196, 0.38); border-radius: 12px; padding: 4px 14px; margin: 6px -14px; }\n'
  + '  .stk-com-price td, .stk-com-price td:first-child, .stk-com-price td:last-child { background: none; border-radius: 0; padding-left: 0; padding-right: 0; }\n'
  + '  .stk-com-price .stk-com-num { font-size: 22px; }\n'
  + '}\n'
  + '</style>\n';

// Mirrors the front of buildCardHTML in builder-template.html, minus the size
// bar and the "See more info" flip: these cards are display-only.
function stkCardHtml(a) {
  const c = STK_CATS[a.cat];
  const name = stkEscape(a.name);
  const img = STK_ASSET_BASE + encodeURIComponent(a.image);
  const activate = 'event.stopPropagation();document.getElementById(\'stk-commercials\').scrollIntoView({behavior:\'smooth\'})';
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
    +     '</div>'
    +   '</div>'
    + '</div>';
}

function buildAudiencesSection() {
  return ''
    + '<section class="stk-audiences">\n'
    + '  <div class="stk-aud-inner">\n'
    + '    <h2 class="category-guide-title">Example Stackt signals and audiences we could tap into</h2>\n'
    + '    <p class="category-guide-sub">Reach renters and homeowners at the moments that matter in their move.</p>\n'
    + '    <div class="stk-aud-grid">' + STK_AUDIENCES.map(stkCardHtml).join('') + '</div>\n'
    + '  </div>\n'
    + '</section>\n';
}

function stkPriceCell(price) {
  return '<td class="stk-com-num">'
    + (price === null ? '<span class="stk-com-incl">' + STK_CHECK + 'Included</span>' : stkEscape(price)) + '</td>';
}

// Totals have no notes, so the label spans the first two columns.
function stkTotalRow(cls, label, value, wrap) {
  return '<tr class="' + cls + '"><td colspan="2">' + label + '</td>'
    + '<td class="stk-com-num">' + (wrap ? '<span>' + value + '</span>' : value) + '</td></tr>';
}

// `cta` closes the section. id="stk-commercials" is where "Activate" lands.
function buildCommercialsSection(cta) {
  const rows = STK_DELIVERABLES.map((d) => '<tr>'
    + '<td class="stk-com-title">' + stkEscape(d.title) + '</td>'
    + '<td class="stk-com-notes-cell"><ul class="stk-com-notes">' + d.notes.map((n) => '<li>' + stkEscape(n) + '</li>').join('') + '</ul></td>'
    + stkPriceCell(d.price) + '</tr>').join('');
  return ''
    + '<section class="prop-commercials" id="stk-commercials">\n'
    + '  <div class="stk-com-inner">\n'
    + '    <div class="prop-commercials-header"><h2 class="prop-commercials-title">Commercials</h2></div>\n'
    + '    <p class="stk-com-intro">' + stkEscape(STK_INTRO) + '</p>\n'
    + '    <div class="stk-com-card">\n'
    + '      <table class="stk-com-table">\n'
    + '        <thead><tr><th scope="col">Deliverable</th><th scope="col">What’s included</th><th class="stk-com-num" scope="col">Price</th></tr></thead>\n'
    + '        <tbody>' + rows + '</tbody>\n'
    + '        <tfoot>'
    +            stkTotalRow('stk-com-value', '3-month programme value', STK_TOTALS.value)
    +            stkTotalRow('stk-com-price', 'Year-end commitment price', STK_TOTALS.price)
    +            stkTotalRow('stk-com-saving', 'Saving', STK_TOTALS.saving, true)
    + '        </tfoot>\n'
    + '      </table>\n'
    + '      <div class="stk-com-addon"><span class="stk-com-addon-icon" aria-hidden="true">+</span>'
    +          '<span><strong>' + stkEscape(STK_ADDON.lead) + '</strong> ' + stkEscape(STK_ADDON.text) + '</span></div>\n'
    + '    </div>\n'
    + '  </div>\n'
    + (cta || '')
    + '</section>\n';
}

// ── CRM "Target & Activate" map ──
// The template's map (#csfMap) is UK-wide (zoom 6, dots spread over ~55
// miles), which reads as random dots in a narrow column, and its Carto tiles
// now come back as a "KEY REQUIRED" placeholder. Here the map div is
// renamed so the template skips it, and stkCrmMap draws a street-level patch
// of Fulham around Kingwood Rd (the demo CRM profile's street) with dots on
// real homes: OpenStreetMap building centroids, every third home, stored as
// "dLat,dLng" offsets from the centre in 1e-5 degrees.
const STK_MAP_CENTER = [51.4785, -0.2141];
const STK_MAP_HOMES = '256,-50;245,117;182,164;292,-7;-85,-139;-107,659;-95,644;-81,634;-13,125;-304,-610;-340,-481;-111,-674;8,-732;-127,-419;-135,-291;-212,-450;-326,-242;-208,-3;-289,33;-49,4;148,641;139,637;-215,655;-201,643;-277,655;-254,641;-249,637;-25,-192;-211,609;-191,443;-204,454;-247,229;-231,269;-238,249;-231,230;-223,288;15,430;21,448;12,416;4,390;1,378;-3,365;12,109;-3,56;94,219;84,502;124,633;98,623;114,627;-240,135;-303,201;-175,532;170,327;166,363;-260,198;-287,452;-295,432;-282,465;-301,421;65,291;81,351;94,397;79,483;71,459;65,434;55,402;60,422;52,390;5,488;16,527;125,606;139,597;151,598;159,623;168,651;-164,616;-211,519;-170,535;-146,547;23,-27;36,-32;308,113;302,183;299,207;261,457;258,483;225,284;298,125;271,147;294,234;286,290;278,246;272,228;266,208;260,190;258,153;247,166;222,134;201,144;277,356;267,343;232,176;218,184;163,224;212,-85;217,-65;223,-46;228,-26;232,-6;239,14;244,33;249,53;255,73;147,-37;234,202;240,220;245,239;253,256;257,277;265,296;270,314;250,534;244,560;240,582;241,518;230,525;221,532;134,241;137,268;242,470;237,448;240,424;227,415;219,394;213,375;206,353;193,466;198,485;202,504;141,282;148,305;151,257;156,277;162,296;202,430;208,449;213,468;219,487;211,533;215,553;221,573;227,594;232,619;-87,-313;109,213;113,196;216,654;278,595;-151,-170;-194,-136;160,177;145,184;130,187;56,243;77,276;107,255;95,266;25,265;29,247;-24,141;-11,255;-11,189;-42,138;-32,202;-21,233;34,301;76,551;-9,289;-21,298;4,322;-9,333;-244,490;-98,545;-50,319;-63,331;-80,345;-104,366;-119,381;-149,407;-163,422;-175,434;-281,504;-70,384;-56,374;-39,356;-84,398;-96,409;-109,421;-122,433;-238,531;-253,540;-266,549;-280,557;-293,567;213,-455;115,278;121,299;126,317;131,338;-235,-162;302,-173;307,-154;57,-42;70,-47;82,-53;95,-58;137,-78;124,-72;112,-66;145,-83;157,-90;170,-97;182,-104;194,-111;-2,-287;58,-117;51,-137;42,-153;34,-173;27,-191;19,-210;12,-228;4,-248;32,17;38,36;44,55;49,74;56,93;59,113;66,131;72,151;77,171;82,190;104,177;98,158;93,139;87,120;82,100;76,81;71,62;65,43;59,24;77,-9;83,10;88,29;95,48;100,68;105,87;111,106;116,125;122,144;127,163;147,149;142,130;136,111;131,91;126,72;120,53;115,34;110,15;104,-4;125,-30;131,-11;136,8;142,28;147,47;153,66;158,87;163,107;168,127;174,146;188,118;183,98;178,79;173,60;168,40;162,21;157,2;152,-18;172,-47;178,-27;183,-8;188,12;193,31;199,51;204,70;209,90;214,109;211,17;206,-3;201,-23;196,-43;233,100;227,77;221,54;215,30;11,-66;24,-75;37,-81;23,-122;16,-140;8,-159;1,-178;-7,-196;-15,-215;-24,-232;28,6;75,-15;169,-60;203,-107;108,182;43,-53;288,-460;270,-422;249,-414;230,-409;213,-428;190,-398;166,-393;144,-391;4,-402;118,-383;104,-379;81,-377;50,-365;28,-361;15,-353;-5,-255;-18,-339;-34,-323;-51,-311;306,-579;-172,-207;-42,-256;-56,-242;205,348;198,326;192,307;185,285;179,265;173,243;118,-647;135,-582;130,-603;149,-546;143,-568;162,-511;184,-441;177,-460;170,-480;141,-574;162,-612;156,-632;174,-575;169,-597;187,-541;204,-483;198,-504;152,-645;194,-518;199,-646;215,-597;208,-617;226,-560;244,-505;238,-525;256,-469;249,-489;233,-538;231,-659;242,-623;259,-566;253,-586;271,-530;264,-550;281,-494;236,-642;277,-516;298,-603;293,-625;285,-646;-106,-201;-76,-187;-196,-189;-215,-177;38,130;27,-618;9,-595;33,-534;23,-552;47,-499;39,-519;58,-463;76,-416;43,-629;50,-608;66,-558;60,-579;78,-522;97,-466;91,-486;111,-429;104,-450;72,-543;15,-574;50,-480;78,-633;98,-570;92,-590;111,-534;104,-554;122,-496;141,-441;134,-460;88,-604;129,-474;-59,-553;-48,-526;-40,-506;-27,-479;-20,-459;-6,-424;-17,-453;-52,-533;-21,-574;2,-513;-5,-532;17,-478;7,-496;35,-429;27,-449;-9,-546;37,-419;259,612;257,620;262,576;267,563;284,457;277,486;278,459;294,551;288,534;298,481;306,507;173,569;205,619;200,600;193,579;198,653;191,631;186,612;183,604;245,545;72,654;-85,608;-151,653;-137,642;-119,628;21,651;6,658;41,639;4,628;-8,623;-23,618;-42,610;-70,593;-59,612;-53,633;-46,651;-293,616;-279,608;-261,596;-253,588;-239,580;-235,576;-195,530;-185,562;-174,552;-119,581;-202,556;-187,605;-184,624;-81,431;-74,452;-67,473;-60,494;-53,515;-45,535;-38,556;-29,583;-71,561;-87,529;-94,508;-100,489;-104,476;-113,457;-54,410;-45,429;-36,457;-38,450;-25,492;-19,513;-11,534;-2,562;2,576;19,595;41,609;35,590;29,571;-30,367;-24,386;-19,405;-13,424;-4,456;4,482;-65,398;13,349;19,368;24,387;31,405;36,431;40,443;33,322;38,340;44,359;49,377;57,344;74,410;100,500;88,454;52,348;100,419;119,486;131,528;82,327;149,540;143,521;137,502;132,482;127,463;122,443;106,386;111,405;117,425;100,366;96,348;90,328;79,290;85,309;169,527;163,508;159,491;153,472;149,455;143,435;139,418;132,393;129,381;102,285;109,310;115,330;119,348;125,369;177,505;172,486;180,519;168,473;161,447;156,428;150,410;145,390;140,370;135,351;-303,465;-296,486;-275,490;-299,361;-292,378;-284,397;-278,414;-271,433;-262,453;-257,473;-299,258;-288,276;-280,294;-271,313;-263,330;-254,348;-245,373;-238,392;-232,414;-227,434;-304,312;-292,333;-285,353;-276,369;-269,386;-257,424;-251,443;-246,461;-282,224;-273,245;-263,265;-255,284;-245,303;-238,322;-205,329;-191,367;-179,405;-235,332;-222,371;-208,410;-276,173;-265,163;-297,153;-285,141;-273,130;-257,101;-249,120;-261,148;-253,167;-245,186;-226,178;-221,201;-214,221;-208,241;-201,261;-194,281;-186,302;-179,323;-172,344;-164,362;-156,382;-209,134;-203,157;-197,176;-190,197;-183,215;-175,234;-169,254;-161,273;-155,295;-147,316;-140,336;-133,358;-191,112;-183,136;-175,157;-167,181;-159,201;-150,224;-143,246;-134,268;-126,287;-119,306;-112,325;-165,91;-156,111;-150,134;-141,153;-134,176;-128,196;-120,217;-112,235;-104,254;-98,274;-90,293;-84,315;-104,51;-97,75;-89,96;-81,119;-74,140;-66,163;-58,184;-48,208;-41,232;-34,253;-28,272;-128,80;-122,103;-114,124;-107,146;-94,183;-85,203;-79,224;-72,243;-65,264;-57,282;-64,30;-55,116;-270,-136;-297,-116';

// Runs in the page (serialised with toString), so plain ES5 and no closures
// over module state. Same palette, mix and 5-second ripple as the template.
function stkCrmMap(center, homes) {
  var el = document.getElementById('stkCrmMap');
  if (!el || typeof L === 'undefined') return;
  var started = false;
  function start() {
    if (started) return;
    started = true;
    var map = L.map(el, {
      center: center, zoom: 16, zoomControl: false,
      dragging: false, scrollWheelZoom: false, doubleClickZoom: false,
      touchZoom: false, boxZoom: false, keyboard: false
    });
    map.attributionControl.setPrefix(false);
    // OpenStreetMap tiles, greyed by .stk-osm-tiles. (Carto's basemaps, which
    // the template uses, now serve a "KEY REQUIRED" placeholder.)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, className: 'stk-osm-tiles', attribution: '© OpenStreetMap'
    }).addTo(map);
    map.createPane('stkDots');
    map.getPane('stkDots').style.zIndex = 450;
    var colours = ['#09AFCF', '#00B050', '#FF0000', '#C571CB', '#5A87C4'];
    var cuts = [35, 85, 175, 193, 273]; // template mix: 35/50/90/18/80
    var dots = [];
    homes.split(';').forEach(function (p, i) {
      var d = p.split(','), dy = +d[0], dx = +d[1];
      var pick = (i * 97) % 273, ci = 0;
      while (pick >= cuts[ci]) ci++;
      var m = L.circleMarker([center[0] + dy / 1e5, center[1] + dx / 1e5], {
        radius: 3, color: 'transparent', fillColor: colours[ci], fillOpacity: 0.8, pane: 'stkDots'
      }).addTo(map);
      if (!m._path) return;
      m._path.style.transformBox = 'fill-box';
      m._path.style.transformOrigin = 'center';
      m._path.style.opacity = '0';
      m._path.style.transform = 'scale(0)';
      dots.push({ el: m._path, dist: Math.sqrt(dy * dy + dx * dx * 0.39) }); // 0.39 ≈ cos²(51.5°)
    });
    var maxDist = 1;
    dots.forEach(function (d) { if (d.dist > maxDist) maxDist = d.dist; });
    function ripple() {
      dots.forEach(function (d) {
        d.el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        d.el.style.opacity = '0';
        d.el.style.transform = 'scale(0)';
      });
      setTimeout(function () {
        dots.forEach(function (d) {
          d.el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          setTimeout(function () {
            d.el.style.opacity = '1';
            d.el.style.transform = 'scale(1)';
          }, (d.dist / maxDist) * 2000);
        });
      }, 400);
    }
    ripple();
    setInterval(ripple, 5000);
    setTimeout(function () { map.invalidateSize(); }, 300);
  }
  if (!('IntersectionObserver' in window)) return start();
  var io = new IntersectionObserver(function (entries) {
    if (!entries.some(function (e) { return e.isIntersecting; })) return;
    io.disconnect();
    setTimeout(start, 600);
  }, { threshold: 0.2 });
  io.observe(el);
}

function buildCrmMapScript() {
  return '<script>(' + stkCrmMap.toString() + ')(' + JSON.stringify(STK_MAP_CENTER) + ', ' + JSON.stringify(STK_MAP_HOMES) + ');</script>\n';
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

// pricingCta: HTML closing the commercials section.
function applyStacktSections(html, pricingCta) {
  const out = stkReplaceSection(html, 'g-search', buildAudiencesSection(), true);
  return stkReplaceSection(out, 'g-commercials', buildCommercialsSection(pricingCta), false)
    .replace('</head>', () => STK_CSS + '</head>')
    // Hero dashboard map (the only video frame on this page).
    .replace('<div class="propensity-video-frame">',
      '<div class="propensity-video-frame"><span class="stk-map-label">Illustrative data</span>')
    .replace('id="csfMap"', 'id="stkCrmMap"')
    .replace('</body>', () => buildCrmMapScript() + '</body>');
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { buildAudiencesSection, buildCommercialsSection, applyStacktSections };
}
