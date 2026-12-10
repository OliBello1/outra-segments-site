// Outra × Stackt sections for /signature-segments/Stackt.
//
// The Stackt alias in api/render.js reuses the DirectMail page (header, Outra
// x direct mail section, trusted brands) and swaps two sections via postRender:
//   - g-search: the category guide gives way to seven signature audience cards —
//     tenure first, then move timing. Built with the template's own card-*
//     classes so they match the cards elsewhere on the site. No audience sizes
//     (there are none for the move-timing windows) and no channel logos on the
//     back (this is a direct-mail page).
//   - g-commercials: the slider/ROI pricing gives way to one fixed package that
//     reads top-down: an intro line, the deliverables, then total value,
//     then the year-end offer (commitment price and saving).
//
// Plain JS with no requires so a local mock can load it with <script src>.

const STK_ASSET_BASE = 'https://outra.vip/';

const STK_AUDIENCES = [
  { name: 'Renters', cat: 'household', image: 'Renters.png' },
  { name: 'Homeowners', cat: 'household', image: 'Owner-Occupied Homes.png' },
  { name: 'Flats', cat: 'household', image: 'Maisonette.png' },
  { name: 'Small homes', cat: 'household', image: 'Small Home.png' },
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
// `null` = "Included". `icon` names entries in STK_ICONS; two stack vertically.
const STK_DELIVERABLES = [
  { title: 'HubSpot enrichment & integration', icon: ['hubspot'],
    notes: ['Full enrichment of 40k HubSpot records',
      'Outra 360 customer analysis to identify exactly who the Stackt customer is at a household level',
      'Live enrichment via API, so every new HubSpot contact is enriched as it comes in',
      '£5k per month for 3 months'],
    price: '£15,000' },
  { title: 'Direct mail', icon: ['mail'],
    notes: ['20k mailers', 'Bespoke audiences for acquisition and CRM reactivation', 'Design support', 'Print and postage',
      'Any additional mailers at a discounted £1 per DM'],
    price: '£24,000' },
  { title: 'Outra platform access', icon: ['meta', 'google'],
    notes: ['Meta and Google audiences', 'For both prospecting and retargeting',
      'Support setting up value-based bidding on Meta', '£999 per month for 3 months'],
    price: '£3,000' },
  { title: 'Campaign strategy & performance', icon: ['strategy'],
    notes: ['Campaign strategy, audience selection and performance analysis',
      'Fortnightly check-ins with our Head of Performance and your account lead, to make sure you get the best out of Outra data'],
    price: null },
];
// Brand marks from Simple Icons (CC0), in brand colour; the rest are line icons.
const STK_LINE = ' fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const STK_ICONS = {
  hubspot: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF7A59" d="M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z"/></svg>',
  meta: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#0866FF" d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"/></svg>',
  google: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"' + STK_LINE + '><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>',
  strategy: '<svg viewBox="0 0 24 24" aria-hidden="true"' + STK_LINE + '><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
};
// Value = the earlier £39,500 plus £3,000 of platform access.
const STK_TOTALS = { value: '£42,500', price: '£29,500', saving: '£13,000' };
const STK_OFFER_TERMS = ['Sign and pay up front by 18th December 2026','Outra can then ingest your data and set you up for success'];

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
  // Centred wrapping rows: four property/tenure cards, then the three move
  // windows (three and two per row on narrower screens).
  + '.stk-aud-grid { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; }\n'
  + '.stk-aud-grid .card-wrapper { flex: 0 0 calc((100% - 48px) / 4); min-width: 0; cursor: default; }\n'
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
  + '.stk-com-card { overflow: hidden; background: #fff; border-radius: 18px; padding: 8px 40px 4px;'
  +   ' box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.45); color: #14143c; }\n'
  + '.stk-com-table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }\n'
  + '.stk-com-table th, .stk-com-table td { padding: 22px 0; vertical-align: top; text-align: left; }\n'
  + '.stk-com-table .stk-com-title { width: 32%; padding-right: 28px; font-size: 16px; font-weight: 700; line-height: 1.45; }\n'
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
  // Logo/icon tile beside each deliverable title. Brand marks keep their own
  // colour; line icons are muted ink. A pair (Meta, Google) stacks two tiles.
  + '.stk-com-title-in { display: flex; align-items: flex-start; gap: 12px; }\n'
  + '.stk-com-icon { flex: 0 0 34px; height: 34px; margin-top: -5px; display: flex; align-items: center; justify-content: center;'
  +   ' border-radius: 9px; background: rgba(20, 24, 60, 0.04); border: 1px solid rgba(20, 24, 60, 0.07);'
  +   ' color: rgba(20, 24, 60, 0.62); }\n'
  + '.stk-com-icon svg { width: 18px; height: 18px; }\n'
  + '.stk-com-icon-stack { flex: 0 0 34px; display: flex; flex-direction: column; gap: 6px; margin-top: -5px; }\n'
  + '.stk-com-icon-stack .stk-com-icon { flex: 0 0 34px; margin-top: 0; }\n'
  // Total value closes the itemised card as a plain sum of the deliverables.
  + '.stk-com-table tfoot td { padding: 20px 0; font-size: 16px; line-height: 1.45; vertical-align: middle;'
  +   ' border-top: 1px solid rgba(20, 24, 60, 0.16); }\n'
  + '.stk-com-value td { font-weight: 800; color: #14143c; }\n'
  + '.stk-com-value .stk-com-num { font-size: 20px; letter-spacing: -0.3px; }\n'
  // Year-end offer: its own card under the itemised one, with a dashed,
  // coupon-like edge on a beige surface. Title and terms on the left; on the
  // right, at every width, the total value struck through above the offer
  // price and the saving.
  + '.stk-com-offer { display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto 1fr;'
  +   ' column-gap: 32px; margin-top: 20px; padding: 26px 32px; border: 1.5px dashed rgba(166, 128, 60, 0.55);'
  +   ' border-radius: 18px; background: rgba(255, 250, 235, 0.96); box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.45);'
  +   ' color: #14143c; }\n'
  + '.stk-com-offer-label { grid-column: 1; grid-row: 1; font-size: 22px; font-weight: 800; letter-spacing: -0.3px; }\n'
  + '.stk-com-offer-terms { grid-column: 1; grid-row: 2; }\n'
  + '.stk-com-offer-right { grid-column: 2; grid-row: 1 / span 2; align-self: center; }\n'
  + '.stk-com-offer-terms { list-style: none; margin: 12px 0 0; padding: 0; display: flex; flex-direction: column; gap: 6px;'
  +   ' font-size: 15px; line-height: 1.5; color: rgba(20, 24, 60, 0.75); }\n'
  + '.stk-com-offer-terms li { display: flex; align-items: flex-start; gap: 8px; }\n'
  + '.stk-com-offer-terms svg { flex: 0 0 16px; width: 16px; height: 16px; margin-top: 3px; fill: none; stroke: #3DB39E;'
  +   ' stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }\n'
  + '.stk-com-offer-right { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; flex-shrink: 0; text-align: right; }\n'
  + '.stk-com-offer-was { font-size: 16px; font-weight: 600; color: rgba(20, 24, 60, 0.5); text-decoration: line-through;'
  +   ' text-decoration-color: rgba(20, 24, 60, 0.4); font-variant-numeric: tabular-nums; }\n'
  + '.stk-com-offer-price { font-size: 38px; font-weight: 800; letter-spacing: -0.8px; line-height: 1.15;'
  +   ' font-variant-numeric: tabular-nums; }\n'
  + '.stk-com-offer-save { display: inline-block; margin-top: 6px; padding: 4px 11px; border-radius: 100px; font-size: 14px;'
  +   ' font-weight: 700; background: rgba(61, 179, 158, 0.14); color: #2a8f7d; white-space: nowrap; }\n'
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
  // CRM map: OSM's own colours (green parks, grey streets) softened to sit with
  // the site's muted palette. Tiles pinned at 257px (1px overlap) so no seams
  // show between them, whatever the template sets for its own map.
  + '.stk-osm-tiles { filter: saturate(0.65) brightness(1.03) contrast(0.92); }\n'
  + '#stkCrmMap .leaflet-tile-container img { width: 257px !important; height: 257px !important; }\n'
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
  + '  .stk-aud-grid .card-wrapper { flex-basis: calc((100% - 32px) / 3); }\n'
  + '  .stk-aud-grid .card-wrapper.has-card-image { height: 345px; }\n'
  // Narrower cards: tag + name drop below the Activate pill and take the full width.
  + '  .stk-aud-grid .card-body { padding-top: 40px; min-height: 118px; }\n'
  + '  .stk-aud-grid .card-name { padding-right: 0; }\n'
  + '}\n'
  + '@media (max-width: 760px) {\n'
  + '  .stk-audiences { padding: 56px 0; }\n'
  + '  .stk-aud-inner { padding: 0 16px; }\n'
  + '  .stk-aud-grid { gap: 12px; }\n'
  + '  .stk-aud-grid .card-wrapper { flex-basis: calc((100% - 12px) / 2); }\n'
  + '  .stk-aud-grid .card-wrapper.has-card-image { height: 290px; }\n'
  + '  .stk-com-intro { margin: -8px auto 24px; font-size: 15px; }\n'
  + '  .stk-com-card { padding: 0 18px; border-radius: 14px; }\n'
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
  + '  .stk-com-table tfoot tr { align-items: center; border-top: 1px solid rgba(20, 24, 60, 0.16); }\n'
  + '  .stk-com-table tfoot td { padding: 16px 0 14px; border-top: 0; }\n'
  // Narrow: title left with the pricing beside it, terms full width beneath.
  + '  .stk-com-offer { column-gap: 14px; margin-top: 16px; padding: 20px 18px; border-radius: 14px; }\n'
  + '  .stk-com-offer-label { font-size: 19px; align-self: center; }\n'
  + '  .stk-com-offer-right { grid-row: 1; }\n'
  + '  .stk-com-offer-terms { grid-column: 1 / -1; margin-top: 14px; font-size: 14px; }\n'
  + '  .stk-com-offer-price { font-size: 28px; }\n'
  + '}\n'
  // Phones: the map's own caption ("Illustrative household volumes") shows
  // under the frame here, so the pill would only crowd the small map.
  + '@media (max-width: 540px) {\n'
  + '  .stk-map-label { display: none; }\n'
  // The template gives the CRM column a 360px floor, which pushes it past the
  // screen edge on phones narrower than ~390px.
  + '  #csfColEnrich { min-width: 0; }\n'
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

function stkIconHtml(names) {
  const tiles = names.map((n) => '<span class="stk-com-icon">' + STK_ICONS[n] + '</span>').join('');
  return names.length > 1 ? '<span class="stk-com-icon-stack">' + tiles + '</span>' : tiles;
}

// `cta` closes the section. id="stk-commercials" is where "Activate" lands.
function buildCommercialsSection(cta) {
  const rows = STK_DELIVERABLES.map((d) => '<tr>'
    + '<td class="stk-com-title"><div class="stk-com-title-in">' + stkIconHtml(d.icon) + '<span>' + stkEscape(d.title) + '</span></div></td>'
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
    // Total value has no notes, so its label spans the first two columns.
    + '        <tfoot><tr class="stk-com-value"><td colspan="2">Total value</td>'
    +            '<td class="stk-com-num">' + STK_TOTALS.value + '</td></tr></tfoot>\n'
    + '      </table>\n'
    + '    </div>\n'
    + '    <div class="stk-com-offer">'
    +      '<span class="stk-com-offer-label">Bespoke year-end offer</span>'
    +      '<ul class="stk-com-offer-terms">' + STK_OFFER_TERMS.map((t) => '<li>' + STK_CHECK + stkEscape(t) + '</li>').join('') + '</ul>'
    +      '<div class="stk-com-offer-right"><span class="stk-com-offer-was">' + STK_TOTALS.value + '</span>'
    +        '<span class="stk-com-offer-price">' + STK_TOTALS.price + '</span>'
    +        '<span class="stk-com-offer-save">Save ' + STK_TOTALS.saving + '</span></div>'
    +    '</div>\n'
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
// real homes: OpenStreetMap building centroids, a random (seeded) 493 of the
// ~2,100 homes in the area so they scatter along the streets rather than
// sitting in even rows, stored as "dLat,dLng" offsets from the centre in 1e-5
// degrees.
const STK_MAP_CENTER = [51.4785, -0.2141];
const STK_MAP_HOMES = '239,121;-172,166;-97,75;285,-646;70,311;70,-47;222,-574;-92,405;107,-546;144,639;229,-554;-113,457;65,291;8,-732;-88,400;-46,216;-271,551;-67,473;137,-78;140,277;170,133;42,-83;-279,478;219,487;73,-535;-209,-179;147,235;-290,339;-46,316;300,199;223,-46;214,109;-285,458;-74,140;-42,173;94,478;-187,381;-238,322;53,87;-293,264;113,273;42,-406;278,595;-133,638;-244,490;78,-51;-208,459;-111,569;44,-36;-164,187;134,241;149,-85;257,80;40,201;41,292;47,68;254,156;116,-68;264,-550;-227,622;223,499;183,-8;19,442;-202,-186;-99,651;-286,510;-109,370;-27,296;47,-615;249,-414;118,293;-12,-280;125,369;-167,181;33,-180;238,-636;68,138;-56,561;-208,-615;-111,-674;-289,384;130,386;12,-228;-12,-209;-96,-433;-249,298;150,460;190,-108;-127,87;-181,633;106,415;145,-431;-156,382;227,77;-243,309;156,277;-51,638;-79,224;1,-178;-206,645;-214,303;62,278;240,582;91,335;294,551;192,25;51,-137;198,326;252,370;-23,-581;-85,608;158,-625;-46,651;-88,521;30,-540;300,489;262,196;152,-645;-131,73;283,195;-98,545;67,50;-154,118;130,187;-137,642;50,-608;150,546;245,117;-14,-169;50,-365;308,113;26,597;-284,397;-98,274;6,658;108,182;-13,-555;11,-153;117,286;-194,-31;-86,638;177,257;93,42;-29,-264;-39,99;176,73;295,-433;39,-510;115,330;208,627;-163,98;-94,183;261,289;95,48;196,478;174,-40;221,573;-32,471;149,310;175,66;56,12;146,-553;91,-486;-254,641;-112,325;101,-17;225,284;-164,267;96,348;224,529;240,220;73,-648;-105,-163;-180,221;190,-398;165,515;166,520;101,74;109,213;129,85;246,39;119,47;-119,581;128,325;-78,438;12,416;-48,529;-121,-259;-257,277;272,228;144,-391;217,-65;39,-519;44,55;236,-532;215,553;-54,410;9,-351;56,93;-222,617;142,430;43,-629;-27,616;57,-42;-195,274;-32,479;-51,371;13,591;-146,403;-227,570;-31,-485;170,-97;-304,161;246,539;-274,374;118,131;-204,630;298,481;269,98;278,459;-68,-235;-49,4;84,196;-164,616;220,492;-214,221;166,-94;-188,-140;15,-574;78,88;-292,439;-53,633;-237,256;139,508;-208,241;-297,367;-151,653;129,381;-296,-270;-57,282;-29,583;182,599;36,-526;-50,319;16,-26;-196,-189;22,-560;6,-504;113,112;141,187;64,237;-31,353;-35,193;-22,-332;211,461;-225,280;-182,572;284,138;-12,-344;278,-509;-107,248;-30,125;-65,480;185,-1;-239,580;7,-240;160,496;42,352;302,183;-124,631;153,66;106,519;-255,-302;136,190;240,20;67,-439;-53,515;129,330;-269,166;-245,186;45,365;242,226;123,-385;277,486;-122,299;-134,268;5,-600;112,252;172,486;-194,183;170,-480;-4,-190;126,374;212,242;186,5;119,565;-169,-47;0,-411;284,-487;27,-618;108,8;9,-595;116,125;277,356;200,197;176,-569;-281,472;233,435;127,163;208,4;-194,-136;79,483;-94,81;101,-456;-182,-145;-44,226;-40,443;163,454;274,234;-123,209;-304,312;235,-410;19,368;-210,649;115,418;217,389;304,-167;13,-580;275,500;202,-490;-49,645;104,-450;122,-36;182,164;237,543;276,493;-208,410;-280,230;296,-610;-55,116;-254,108;255,271;103,-62;-64,30;121,-504;57,99;42,-153;210,632;-158,420;-192,540;168,127;82,327;-186,127;199,491;-24,76;-235,407;26,-116;-273,130;120,-413;190,-63;-139,161;-56,-242;4,-402;-9,333;56,243;15,430;-179,323;46,62;108,-436;-143,246;34,-173;41,609;162,296;29,303;-227,434;-103,153;164,28;-229,-327;187,111;-110,241;-89,642;205,619;143,521;-130,191;157,433;-14,527;302,-588;-48,208;143,383;110,399;-107,469;-251,114;-260,198;159,-517;-272,169;-152,125;9,500;-161,195;-96,409;235,0;-36,563;281,521;250,534;164,460;28,565;-183,308;-232,161;249,527;277,-516;90,-597;173,60;161,15;210,-92;122,-496;204,613;232,195;190,124;-68,331;29,247;-81,119;-11,189;234,-652;-199,569;40,43;-211,226;183,604;-277,484;100,366;202,504;-90,293;212,-85;-83,546;275,374;-19,513;217,-404;229,601;44,455;-217,384;-76,230;-85,534;-99,495;266,208;-250,223;149,-546;202,339;18,-470;136,-590;18,-134;-85,203;-301,472;-252,366;-171,430;206,442;-292,378;-146,323;167,120;111,21;124,312;250,159;-258,155;111,106;262,-557;162,21;132,-596;304,168;85,315;294,253;163,107;-183,136;134,600;-240,135;-88,597;154,-11;7,-496;226,-560;153,-87;-93,-547;299,568;28,6;254,643;-155,295;-15,-215;-36,354;-25,492;-212,-450;-125,95;88,29;-303,356;237,7;33,-534;214,-78;203,-633;281,-72';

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
    // OpenStreetMap tiles, softened by .stk-osm-tiles. (Carto's basemaps, which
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
