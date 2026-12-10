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
// `null` = "Included". `icon` names an entry in STK_ICONS.
const STK_DELIVERABLES = [
  { title: 'HubSpot enrichment & integration', icon: 'hubspot',
    notes: ['Full enrichment of 40k HubSpot records',
      'Outra 360 customer analysis to identify exactly who the Stackt customer is at a household level',
      'Live enrichment via API, so every new HubSpot contact is enriched as it comes in',
      '£5k per month for 3 months'],
    price: '£15,000' },
  { title: 'Direct mail', icon: 'mail',
    notes: ['20k mailers', 'Bespoke audiences for acquisition and CRM reactivation',
      'Design support from Zap Post, combining creative and performance expertise', 'Print and postage',
      'Any additional mailers at a discounted £1 per DM'],
    price: '£24,000' },
  { title: 'Outra platform access', icon: 'platform',
    notes: ['Meta and Google audiences for both prospecting and retargeting',
      'Support setting up value-based bidding on Meta', '£999 per month for 3 months'],
    price: '£3,000' },
  { title: 'Campaign strategy & performance', icon: 'strategy',
    notes: ['Strategy across CRM, direct mail and Meta and Google',
      'Audience selection and performance analysis',
      'Fortnightly check-ins with our Head of Performance and Outra account lead, to make sure you get the best out of Outra data'],
    price: null },
];
// HubSpot's mark from Simple Icons (CC0), in brand colour; the rest are line icons.
const STK_LINE = ' fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const STK_ICONS = {
  hubspot: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF7A59" d="M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"' + STK_LINE + '><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>',
  platform: '<svg viewBox="0 0 24 24" aria-hidden="true"' + STK_LINE + '><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 12l3-3 2.5 2 4-4"/></svg>',
  strategy: '<svg viewBox="0 0 24 24" aria-hidden="true"' + STK_LINE + '><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"' + STK_LINE + '><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"' + STK_LINE + '><path d="M3.5 11.5 12 4l8.5 7.5M6 10v10h12V10M10 20v-5h4v5"/></svg>',
};
// Value is the sum of the priced deliverables (£15,000 + £24,000 + £3,000);
// keep it in step with them. Saving = value - price.
const STK_TOTALS = { value: '£42,000', price: '£29,500', saving: '£12,500' };
// Offer terms, read as a timeline.
const STK_OFFER_TERMS = [
  'Sign and pay up front by 18th December 2026',
  'Target timeline to ingest your HubSpot profiles before Christmas',
  'Working session before Christmas or in the first week back in January to kick off a hyper-targeted strategy, capturing demand from the end of January onwards',
];

const STK_CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';

// ── "Where this audience lives" (from the Stackt Audience deck) ──
// One audience definition, cut for two cities; a toggle swaps the city. Maps
// are the deck's own, re-encoded as JPEG in public/.
const STK_CITY_DEF = [
  { icon: 'calendar', label: 'Move timing', text: 'Moving within the next 6 weeks or moved within the last 3 months' },
  { icon: 'home', label: 'Home type', text: 'Renters, flats / maisonettes or small homes' },
];
const STK_CITIES = [
  { key: 'london', name: 'London', total: '27,115', shareVal: '0.1%', shareLabel: 'of UK households',
    note: 'London here means postcode districts fully within the M25.',
    map: 'stackt-map-london.jpg', mapAlt: 'Greater London, shaded by where this audience lives', mapCentre: [0.56, 0.52],
    // Top 20. The deck's top 10 are the dashboard figures reduced by 15%;
    // positions 11-20 are reduced the same way.
    postcodes: [['E14', 1147], ['SW11', 709], ['SE1', 609], ['E1', 563], ['N1', 526], ['CR0', 389], ['SW6', 388], ['W2', 372], ['SW19', 366], ['NW6', 361],
      ['E16', 356], ['NW1', 351], ['N4', 340], ['SW18', 322], ['SW8', 319], ['N7', 306], ['NW3', 304], ['E3', 292], ['SE16', 275], ['SE10', 269]] },
  { key: 'manchester', name: 'Manchester', total: '3,798', shareVal: '0.01%', shareLabel: 'of UK households',
    map: 'stackt-map-manchester.jpg', mapAlt: 'Greater Manchester, shaded by where this audience lives', mapCentre: [0.53, 0.51],
    // Top 20, derived the same way as London's.
    postcodes: [['M3', 488], ['M15', 368], ['M4', 347], ['M1', 288], ['M5', 252], ['M20', 186], ['M50', 184], ['M16', 138], ['M6', 94], ['M14', 89],
      ['BL1', 82], ['M33', 65], ['M30', 53], ['M7', 52], ['M21', 48], ['SK1', 40], ['SK9', 39], ['BL9', 33], ['M8', 31], ['M26', 29]] },
];
// Rows visible before the postcode list scrolls.
const STK_PC_VISIBLE = 10;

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
  // ── Where this audience lives ──
  // Same navy as the commercials. Definition chips, then a segmented London /
  // Manchester toggle, then one panel: map left, stat + postcode bars right.
  + '.stk-cities { background: linear-gradient(160deg, #0A135B 0%, #131F8C 100%); color: #fff; padding: 72px 24px 80px; }\n'
  + '.stk-cities-inner { max-width: 1060px; margin: 0 auto; }\n'
  + '.stk-cities-head { max-width: 720px; margin: 0 auto 28px; text-align: center; }\n'
  + '.stk-cities-title { margin: 0 0 10px; font-size: 30px; font-weight: 800; letter-spacing: -0.6px; }\n'
  + '.stk-cities-sub { margin: 0; font-size: 17px; line-height: 1.55; color: rgba(255, 255, 255, 0.78); }\n'
  // Definition chips: two equal columns spanning the panel's width, on a
  // brighter surface than the panel so they don't get lost.
  + '.stk-cities-def { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 16px; }\n'
  // The icon tile stretches to the chip's inner height, a column beside the text.
  + '.stk-def { display: flex; align-items: stretch; gap: 14px; padding: 14px 18px 14px 14px; border-radius: 14px;'
  +   ' background: rgba(255, 255, 255, 0.11); border: 1px solid rgba(255, 255, 255, 0.2); }\n'
  // Square: the script sets the width to the stretched height (fitDefs).
  + '.stk-def-icon { flex: 0 0 auto; align-self: stretch; width: 46px; min-height: 46px; display: flex; align-items: center;'
  +   ' justify-content: center; border-radius: 10px; background: rgba(159, 170, 255, 0.24); color: #fff; }\n'
  + '.stk-def-icon svg { width: 42%; height: 42%; }\n'
  + '.stk-def > div { align-self: flex-start; }\n'
  + '.stk-def-label { display: block; margin-bottom: 4px; font-size: 11px; font-weight: 700; letter-spacing: 0.8px;'
  +   ' text-transform: uppercase; color: #c9d0ff; }\n'
  + '.stk-def-text { font-size: 15px; font-weight: 600; line-height: 1.45; color: #fff; }\n'
  // The toggle sits inside the city box, centred above the map and figures.
  + '.stk-city-box { padding: 22px; border-radius: 18px; background: rgba(255, 255, 255, 0.06);'
  +   ' border: 1px solid rgba(255, 255, 255, 0.1); }\n'
  + '.stk-cities-toggle { display: flex; justify-content: center; margin-bottom: 22px; }\n'
  + '.stk-seg { display: inline-flex; padding: 4px; border-radius: 100px; background: rgba(255, 255, 255, 0.1);'
  +   ' border: 1px solid rgba(255, 255, 255, 0.12); }\n'
  + '.stk-seg button { appearance: none; border: 0; background: transparent; color: rgba(255, 255, 255, 0.75); font: inherit;'
  +   ' font-size: 15px; font-weight: 700; padding: 10px 28px; border-radius: 100px; cursor: pointer;'
  +   ' transition: background 0.2s, color 0.2s; }\n'
  + '.stk-seg button[aria-selected="true"] { background: #fff; color: var(--outra-navy); box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18); }\n'
  + '.stk-seg button:focus-visible { outline: 2px solid #9FAAFF; outline-offset: 2px; }\n'
  + '.stk-city { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); grid-template-rows: auto 1fr;'
  +   ' gap: 20px 28px; animation: stk-city-in 0.28s ease; }\n'
  + '.stk-city[hidden] { display: none; }\n'
  + '@keyframes stk-city-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }\n'
  // The map fills the left column's full height (cover-cropped a little).
  + '.stk-city-map { grid-column: 1; grid-row: 1 / span 2; position: relative; min-height: 320px; border-radius: 12px;'
  +   ' overflow: hidden; background: #e8ecf0; }\n'
  + '.stk-city-map img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }\n'
  // Stat row: the count on the left, the share-of-UK callout top right (the
  // point being how small the audience is), the definition note beneath both.
  + '.stk-city-stat { grid-column: 2; grid-row: 1; display: grid; grid-template-columns: minmax(0, 1fr) auto;'
  +   ' gap: 8px 16px; align-items: start; }\n'
  + '.stk-city-stat-main { display: flex; flex-direction: column; }\n'
  + '.stk-city-num { font-size: 44px; font-weight: 800; letter-spacing: -1.2px; line-height: 1; font-variant-numeric: tabular-nums; }\n'
  + '.stk-city-num-label { margin-top: 6px; font-size: 15px; color: rgba(255, 255, 255, 0.8); }\n'
  + '.stk-city-share { display: flex; flex-direction: column; align-items: flex-end; max-width: 150px; padding: 10px 14px;'
  +   ' border-radius: 12px; text-align: right; background: rgba(159, 170, 255, 0.14); border: 1px solid rgba(159, 170, 255, 0.28); }\n'
  + '.stk-city-share-val { font-size: 24px; font-weight: 800; letter-spacing: -0.5px; line-height: 1; font-variant-numeric: tabular-nums; }\n'
  + '.stk-city-share-label { margin-top: 5px; font-size: 12px; font-weight: 600; line-height: 1.3; color: #c9d0ff; }\n'
  + '.stk-city-note { grid-column: 1 / -1; font-size: 12px; line-height: 1.45; color: rgba(255, 255, 255, 0.55); }\n'
  + '.stk-city-pc { grid-column: 2; grid-row: 2; }\n'
  + '.stk-city-pc-head { display: flex; justify-content: space-between; padding-bottom: 8px; margin-bottom: 4px; font-size: 11px;'
  +   ' font-weight: 700; letter-spacing: 0.7px; text-transform: uppercase; color: rgba(255, 255, 255, 0.55);'
  +   ' border-bottom: 1px solid rgba(255, 255, 255, 0.12); }\n'
  // Ten rows show; longer lists scroll inside, with a fade (is-more, toggled
  // by the script) until the end is reached.
  + '.stk-city-pc ol { list-style: none; margin: 0; padding: 0; max-height: 310px; overflow-y: auto; overscroll-behavior: contain;'
  +   ' scrollbar-width: thin; scrollbar-color: rgba(255, 255, 255, 0.3) transparent; }\n'
  + '.stk-city-pc ol::-webkit-scrollbar { width: 6px; }\n'
  + '.stk-city-pc ol::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.3); border-radius: 100px; }\n'
  + '.stk-city-pc ol.is-more { -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - 36px), transparent);'
  +   ' mask-image: linear-gradient(to bottom, #000 calc(100% - 36px), transparent); }\n'
  + '.stk-city-pc li { display: grid; grid-template-columns: 52px 1fr 56px; align-items: center; gap: 10px; padding: 5px 6px 5px 0; font-size: 14px; }\n'
  + '.stk-pc-code { font-weight: 700; }\n'
  + '.stk-pc-bar { height: 8px; border-radius: 100px; background: rgba(255, 255, 255, 0.1); overflow: hidden; }\n'
  + '.stk-pc-bar i { display: block; height: 100%; border-radius: 100px; background: linear-gradient(90deg, #6274ff, #9FAAFF); }\n'
  + '.stk-pc-n { text-align: right; font-variant-numeric: tabular-nums; color: rgba(255, 255, 255, 0.85); }\n'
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
  // colour; line icons are muted ink.
  + '.stk-com-title-in { display: flex; align-items: flex-start; gap: 12px; }\n'
  + '.stk-com-icon { flex: 0 0 34px; height: 34px; margin-top: -5px; display: flex; align-items: center; justify-content: center;'
  +   ' border-radius: 9px; background: rgba(20, 24, 60, 0.04); border: 1px solid rgba(20, 24, 60, 0.07);'
  +   ' color: rgba(20, 24, 60, 0.62); }\n'
  + '.stk-com-icon svg { width: 18px; height: 18px; }\n'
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
  // Trusted-brands carousel: logos 20% bolder than the template's 50%, and a
  // wider edge fade so a part-visible logo reads as dissolving rather than cut.
  + '.social-proof-set img { opacity: 0.6; }\n'
  + '.social-proof-set img[alt="Virgin Media"] { height: 38px; }\n'
  + '.social-proof-scroll { -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%);'
  +   ' mask-image: linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%); }\n'
  // ── CRM enrichment (template g-firstparty) ──
  // The template leaves only 16-40px above the title and up to 72px below
  // the flow; match this page's other sections.
  + '.cust-seg { padding-top: 72px; padding-bottom: 80px; }\n'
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
  // Cities: definitions stack, the toggle fills the width, and the panel
  // becomes one column: stat, then map (at its own aspect), then postcodes.
  + '  .stk-cities { padding: 56px 16px 64px; }\n'
  + '  .cust-seg { padding-top: 56px; padding-bottom: 64px; }\n'
  + '  .stk-cities-title { font-size: 26px; }\n'
  + '  .stk-cities-sub { font-size: 15px; }\n'
  + '  .stk-cities-def { grid-template-columns: 1fr; gap: 10px; margin-bottom: 12px; }\n'
  + '  .stk-def { padding: 12px 16px 12px 12px; }\n'
  + '  .stk-def-icon { min-height: 42px; }\n'
  + '  .stk-def-text { font-size: 14px; }\n'
  + '  .stk-city-box { padding: 16px; border-radius: 14px; }\n'
  + '  .stk-cities-toggle { margin-bottom: 16px; }\n'
  + '  .stk-seg { width: 100%; }\n'
  + '  .stk-seg button { flex: 1; padding: 10px 12px; }\n'
  + '  .stk-city { grid-template-columns: 1fr; grid-template-rows: none; gap: 16px; }\n'
  + '  .stk-city-map, .stk-city-stat, .stk-city-pc { grid-column: 1; grid-row: auto; }\n'
  + '  .stk-city-stat { order: 1; }\n'
  + '  .stk-city-map { order: 2; min-height: 0; aspect-ratio: 4 / 3; }\n'
  + '  .stk-city-pc { order: 3; }\n'
  + '  .stk-city-num { font-size: 38px; }\n'
  + '  .stk-city-share { max-width: 130px; padding: 8px 12px; }\n'
  + '  .stk-city-share-val { font-size: 22px; }\n'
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
    + '</section>\n'
    + buildCitiesSection();
}

function stkNum(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function stkCityPanel(c, i) {
  const max = c.postcodes[0][1];
  const rows = c.postcodes.map(([code, n]) => '<li>'
    + '<span class="stk-pc-code">' + stkEscape(code) + '</span>'
    + '<span class="stk-pc-bar"><i style="width:' + Math.round(n / max * 100) + '%"></i></span>'
    + '<span class="stk-pc-n">' + stkNum(n) + '</span></li>').join('');
  return ''
    + '<div class="stk-city" id="stk-city-' + c.key + '" data-city="' + c.key + '" role="tabpanel" aria-labelledby="stk-tab-' + c.key + '"' + (i ? ' hidden' : '') + '>'
    // mapCentre is where the shaded area's centre sits in the image (measured
    // per image, as fractions); the script centres the cover crop on it.
    +   '<div class="stk-city-map"><img src="/' + c.map + '" alt="' + stkEscape(c.mapAlt) + '" loading="lazy"'
    +     ' data-cx="' + c.mapCentre[0] + '" data-cy="' + c.mapCentre[1] + '"></div>'
    +   '<div class="stk-city-stat"><div class="stk-city-stat-main"><span class="stk-city-num">' + c.total + '</span>'
    +     '<span class="stk-city-num-label">households in ' + stkEscape(c.name) + '</span></div>'
    +     '<div class="stk-city-share"><span class="stk-city-share-val">' + stkEscape(c.shareVal) + '</span>'
    +       '<span class="stk-city-share-label">' + stkEscape(c.shareLabel) + '</span></div>'
    +     (c.note ? '<span class="stk-city-note">' + stkEscape(c.note) + '</span>' : '') + '</div>'
    +   '<div class="stk-city-pc"><div class="stk-city-pc-head"><span>Top ' + c.postcodes.length + ' postcodes</span><span>Households</span></div>'
    +     '<ol' + (c.postcodes.length > STK_PC_VISIBLE ? ' class="is-more"' : '') + '>' + rows + '</ol></div>'
    + '</div>';
}

// Plain ES5, inline: the toggle swaps panels and keeps the tab semantics.
const STK_CITIES_JS = ''
  + '<script>(function () {\n'
  + '  var root = document.getElementById("stk-cities"); if (!root) return;\n'
  + '  var tabs = root.querySelectorAll(".stk-seg button"), panels = root.querySelectorAll(".stk-city");\n'
  + '  function show(city) {\n'
  + '    for (var i = 0; i < tabs.length; i++) { var on = tabs[i].getAttribute("data-city") === city;\n'
  + '      tabs[i].setAttribute("aria-selected", on ? "true" : "false"); tabs[i].tabIndex = on ? 0 : -1; }\n'
  + '    for (var j = 0; j < panels.length; j++) panels[j].hidden = panels[j].getAttribute("data-city") !== city;\n'
  + '    fitMaps();\n'
  + '  }\n'
  + '  for (var k = 0; k < tabs.length; k++) (function (b, idx) {\n'
  + '    b.addEventListener("click", function () { show(b.getAttribute("data-city")); });\n'
  + '    b.addEventListener("keydown", function (e) {\n'
  + '      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;\n'
  + '      var n = tabs[(idx + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];\n'
  + '      n.focus(); show(n.getAttribute("data-city"));\n'
  + '    });\n'
  + '  })(tabs[k], k);\n'
  // Centre each map's cover crop on its shaded area: scale the image as
  // object-fit: cover does, find where the measured centre lands, and pick the
  // object-position that puts it at the frame's centre (clamped to the edges).
  + '  var maps = root.querySelectorAll(".stk-city-map img");\n'
  + '  function fitMap(img) {\n'
  + '    var box = img.parentNode, cw = box.clientWidth, ch = box.clientHeight, nw = img.naturalWidth, nh = img.naturalHeight;\n'
  + '    if (!cw || !ch || !nw || !nh) return;\n'
  + '    var s = Math.max(cw / nw, ch / nh), iw = nw * s, ih = nh * s, ox = iw - cw, oy = ih - ch;\n'
  + '    var bx = parseFloat(img.getAttribute("data-cx")), by = parseFloat(img.getAttribute("data-cy"));\n'
  + '    var px = ox > 1 ? Math.min(1, Math.max(0, (bx * iw - cw / 2) / ox)) : 0.5;\n'
  + '    var py = oy > 1 ? Math.min(1, Math.max(0, (by * ih - ch / 2) / oy)) : 0.5;\n'
  + '    img.style.objectPosition = (px * 100).toFixed(1) + "% " + (py * 100).toFixed(1) + "%";\n'
  + '  }\n'
  + '  function fitMaps() { for (var i = 0; i < maps.length; i++) fitMap(maps[i]); }\n'
  + '  for (var q = 0; q < maps.length; q++) maps[q].addEventListener("load", fitMaps);\n'
  + '  window.addEventListener("resize", fitMaps);\n'
  + '  fitMaps();\n'
  // Definition chips: make each icon tile a square the height of its chip.
  // Two passes, since widening the tile can rewrap the text and change the height.
  + '  var defIcons = root.querySelectorAll(".stk-def-icon");\n'
  + '  function fitDefs() {\n'
  + '    for (var pass = 0; pass < 2; pass++) for (var i = 0; i < defIcons.length; i++) {\n'
  + '      if (!pass) defIcons[i].style.width = "";\n'
  + '      defIcons[i].style.width = defIcons[i].offsetHeight + "px";\n'
  + '    }\n'
  + '  }\n'
  + '  window.addEventListener("resize", fitDefs);\n'
  + '  fitDefs();\n'
  + '  var lists = root.querySelectorAll(".stk-city-pc ol");\n'
  + '  for (var m = 0; m < lists.length; m++) (function (ol) {\n'
  + '    function edge() { ol.classList.toggle("is-more", ol.scrollTop + ol.clientHeight < ol.scrollHeight - 2); }\n'
  + '    ol.addEventListener("scroll", edge); edge();\n'
  + '  })(lists[m]);\n'
  + '})();</script>\n';

function buildCitiesSection() {
  const defs = STK_CITY_DEF.map((d) => '<div class="stk-def"><span class="stk-def-icon">' + STK_ICONS[d.icon] + '</span>'
    + '<div><span class="stk-def-label">' + stkEscape(d.label) + '</span><span class="stk-def-text">' + stkEscape(d.text) + '</span></div></div>').join('');
  const tabs = STK_CITIES.map((c, i) => '<button type="button" role="tab" id="stk-tab-' + c.key + '" data-city="' + c.key + '"'
    + ' aria-selected="' + (i ? 'false' : 'true') + '" aria-controls="stk-city-' + c.key + '"' + (i ? ' tabindex="-1"' : '') + '>'
    + stkEscape(c.name) + '</button>').join('');
  return ''
    + '<section class="stk-cities" id="stk-cities">\n'
    + '  <div class="stk-cities-inner">\n'
    + '    <div class="stk-cities-head"><h2 class="stk-cities-title">Where this audience lives</h2>'
    +      '<p class="stk-cities-sub">The same audience definition, cut two ways: London and Manchester.</p></div>\n'
    + '    <div class="stk-cities-def">' + defs + '</div>\n'
    + '    <div class="stk-city-box">\n'
    + '      <div class="stk-cities-toggle"><div class="stk-seg" role="tablist" aria-label="City">' + tabs + '</div></div>\n'
    + '      ' + STK_CITIES.map(stkCityPanel).join('\n      ') + '\n'
    + '    </div>\n'
    + '  </div>\n'
    + STK_CITIES_JS
    + '</section>\n';
}

function stkPriceCell(price) {
  return '<td class="stk-com-num">'
    + (price === null ? '<span class="stk-com-incl">' + STK_CHECK + 'Included</span>' : stkEscape(price)) + '</td>';
}

function stkIconHtml(name) {
  return '<span class="stk-com-icon">' + STK_ICONS[name] + '</span>';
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
