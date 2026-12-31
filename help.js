/* Logistics Desk — Help pane (help.js) v1.0.4 · 31-12-2026
   One shared file, loaded by index.html with <script src="help.js" defer>. No libraries.
   Opens with F1, the ? button in the header, "Help" in the side menu, or any <a href="#" data-help="topic-id">.
   Esc or ✕ closes it. It opens on the topic for the screen you are on: the page sets
   window.HELP_CONTEXT = () => 'topic-id'.
   When a feature changes, change its topic here too: what each label means AND what to do. */
(function () {
  'use strict';
  const HELP_VERSION = '1.0.4';

  /* ---------- small writing helpers ---------- */
  const steps = a => '<ol class="hp-steps">' + a.map(x => '<li>' + x + '</li>').join('') + '</ol>';
  const list = a => '<ul class="hp-list">' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>';
  const tip = t => '<div class="hp-tip">' + t + '</div>';
  const warn = t => '<div class="hp-tip hp-warn">' + t + '</div>';
  const k = t => '<kbd>' + t + '</kbd>';
  const dl = pairs => '<dl class="hp-dl">' + pairs.map(([a, b]) => '<dt>' + a + '</dt><dd>' + b + '</dd>').join('') + '</dl>';
  const go = (id, text) => '<a href="#" data-help="' + id + '">' + text + '</a>';

  /* ---------- topics ----------
     views: the screens (data-v of the side menu) where this topic is listed first. */
  const TOPICS = [
    { id: 'start', group: 'Start', title: 'Getting started', views: [],
      line: 'What the tool does and the order of a normal day.',
      body: `<p>Logistics Desk turns the orders on hand into vehicle loading plans and keeps a record of what went out. Everything is saved in the company's Google Sheet, so every PC and phone shows the same data.</p>
      <h4>A normal day</h4>
      ${steps([
        '<b>Orders</b> — add the day\'s orders: from the <b>Order Reader</b>, by pasting from the sheet, or with <b>Type an order</b>. ' + go('orders', 'More'),
        '<b>Confirm orders</b> — send each party its order confirmation on WhatsApp. ' + go('confirm', 'More'),
        '<b>1 Build plan</b> — pick a vehicle, its routes, press <b>Pull … waiting</b>, then arrange the stops. ' + go('plan', 'More'),
        '<b>2 Final plan</b> — check, add notes, <b>Download Excel</b> / <b>Copy</b>, then <b>Add to log</b>. ' + go('final', 'More'),
        '<b>3 Plan log</b> — when the vehicle is back, enter what did not go and press <b>Apply delivery</b>. ' + go('log', 'More')
      ])}
      <h4>Moving around</h4>
      ${list([
        '<b>☰</b> opens the side menu. On a PC the icons always show on the left; on a phone swipe right from the left edge.',
        'The orange <b>Logistics</b> button goes back to the step you used last; inside Logistics it becomes <b>‹ Prev / Next ›</b>.',
        '<b>↶ ↷</b> (top right) undo and redo your last changes.',
        'The version is at the bottom of the side menu — check it after an update.'
      ])}
      ${tip('Press ' + k('F1') + ' on any screen to open the help for that screen. ' + k('Esc') + ' closes it.')}` },

    { id: 'badges', group: 'Start', title: 'Saved & sync badges', views: [],
      line: 'The two badges at the top right: what each one says and what to do.',
      body: `<p>Every change is saved on this device at once and then sent to the Google Sheet. The badges show where your last change is.</p>
      ${dl([
        ['All saved', 'Saved on this device. <b>Do:</b> nothing. Tap it to save at once.'],
        ['Sheet synced · 10:42', 'The sheet has everything; the time is the last sync. <b>Do:</b> nothing.'],
        ['Syncing with sheet…', 'Sending or fetching right now. <b>Do:</b> wait a few seconds before closing.'],
        ['Not sent to sheet yet (yellow)', 'A change made here is not in the sheet yet. <b>Do:</b> tap it to send now. Do not close the tool until it turns green.'],
        ['Sheet not reached — retry', 'No internet, or Google was busy. The tool keeps trying by itself. <b>Do:</b> check the internet, then tap <b>Retry</b>.'],
        ['Sync stopped — check Setup', 'The connection needs attention (wrong key, login ended). <b>Do:</b> open ' + go('setup-sync', 'Setup → Google Sheet sync') + ' and read the message there.'],
        ['Sheet: choose data', 'The sheet and this device both have data and the tool needs you to choose. <b>Do:</b> open Setup and choose; if unsure, call Paul.']
      ])}
      ${tip('Closing the window while a change is not sent gives a warning on a PC. Phones cannot warn — check the badge is green before you lock the phone.')}` },

    { id: 'login', group: 'Start', title: 'Login, PIN & companies', views: [],
      line: 'Logging in, switching between EKM and CLT&KNR, and a forgotten PIN.',
      body: `<h4>Logging in</h4>
      ${steps(['Type your name as it was added (capitals do not matter).', 'Type your PIN (4 to 8 digits) — type it, do not let Chrome fill a saved password.', 'Press <b>Log in</b>. You stay logged in until you press <b>Log out</b>.'])}
      ${dl([
        ['Wrong name or PIN', 'Name or PIN does not match. <b>Do:</b> retype both carefully.'],
        ['Blocked / too many tries', '5 wrong PINs lock that name for 10 minutes. <b>Do:</b> wait 10 minutes.']
      ])}
      <h4>Two companies</h4>
      <p>Top right: <b>Welcome, Paul · EKM ▾</b>. Tap it and pick <b>1. EKM</b> or <b>2. CLT&amp;KNR</b>. Each company has its own sheet and its own orders; the page reloads into that company.</p>
      <h4>Forgot the PIN</h4>
      ${steps(['On any device that is still logged in: <b>Admin</b> (PIN 1010) → <b>People</b>.', 'Type the name and a new PIN, press <b>Add / change PIN</b>.', 'Log in with the new PIN.'])}
      ${tip('If no device is logged in anywhere, ask Paul — logins must be reset in the sheet\'s script.')}` },

    { id: 'dashboard', group: 'Daily', title: 'Dashboard', views: ['dash'],
      line: 'The first screen: today\'s numbers and everything that needs a decision.',
      body: `<h4>Today at a glance</h4>
      ${dl([
        ['parties / items added today', 'Orders that came in today.'],
        ['parties / items on hand', 'Everything still waiting in Orders.'],
        ['on the plan / not placed', 'Parties on a Build plan vehicle / still waiting. Red = some are not placed.'],
        ['2+ days / 5+ days old', 'Old orders. <b>Do:</b> plan these first.'],
        ['parties on hold', 'Batches put on hold. They are not pulled onto vehicles.'],
        ['logs to clear', 'Plan log entries not finished. <b>Do:</b> open ' + go('log', 'Plan log') + ' and apply them.']
      ])}
      <h4>Cards that can appear</h4>
      ${dl([
        ['Possible plans', 'Each route combination with its weight on hand. <b>Do:</b> pick a vehicle and press <b>Send … →</b> to start that vehicle in Build plan.'],
        ['… out of stock / short', 'Items on order with no stock. <b>Do:</b> check stock before planning those parties.'],
        ['Due today / tomorrow · Past due date', 'Batches with a due date. <b>Do:</b> plan them now.'],
        ['Hold ended', 'A hold date has passed. <b>Do:</b> press release, or give a new date.'],
        ['Duplicate order lines', 'Same party, item, qty and date twice. <b>Do:</b> remove the extra line in Orders.'],
        ['No route tagged — cannot be planned', 'A party with no route is never pulled. <b>Do:</b> tap its routes and press <b>Confirm</b>.'],
        ['Delivery location with no route', 'An order to a site needs its own route. <b>Do:</b> set it here.'],
        ['No place / pincode saved', 'Map route cannot find the party. <b>Do:</b> add place and pincode.'],
        ['Requests from … / Your requests to …', 'Orders passed between the branches. ' + go('requests', 'See Requests')],
        ['By sheet tab', 'Parties, lines and kg per tab.'],
        ['Vehicles on the current plan', 'Each Build plan vehicle with its load and % used.']
      ])}
      ${tip('Fix things right on the Dashboard — you do not need to find the party elsewhere.')}` },

    { id: 'requests', group: 'Daily', title: 'Requests between branches', views: ['dash'],
      line: 'Asking CLT&KNR (or EKM) to deliver a party, and answering their requests.',
      body: `<h4>Asking the other branch</h4>
      ${steps([
        'In <b>Orders</b>, press <b>Req delivery – CLT&amp;KNR</b> on the party\'s card. (Or in Build plan: <b>☐ Select parties</b> → tick cards → <b>Ask CLT&amp;KNR…</b>)',
        'Tick the routes you suggest and add a note if needed (e.g. urgent, by Friday).',
        'Send. The party\'s waiting lines go <b>on hold</b> here: "Asked CLT&amp;KNR to deliver".'
      ])}
      ${dl([
        ['WAITING', 'They have not answered yet.'],
        ['ACCEPTED', 'They will deliver. The lines leave your Orders. <b>Do:</b> press <b>OK</b>.'],
        ['ACCEPTED · DELAY', 'They will deliver later (see their note).'],
        ['REJECTED', 'They will not deliver (reason shown). The hold is lifted and the lines come back to plan.']
      ])}
      <h4>Answering a request</h4>
      <p>Requests from the other branch show at the top of the Dashboard.</p>
      ${dl([
        ['Accept', 'Pick the route and tab; the order is added to your sheet.'],
        ['Delay', 'Same as Accept, with a note such as "tomorrow".'],
        ['Reject', 'A reason is needed; the other branch sees it.']
      ])}
      ${tip('You must be logged in to both companies on the device you ask from.')}` },

    { id: 'orders', group: 'Daily', title: 'Orders', views: ['orders'],
      line: 'Adding orders and the buttons on each party card.',
      body: `<h4>Ways to add orders</h4>
      ${list([
        '<b>Order Reader</b> (top) — read WhatsApp orders and send them here. ' + go('reader', 'More'),
        '<b>Paste orders from Google Sheet</b> — copy rows from the sheet layout (party row, then item rows), paste, press <b>Add</b>.',
        '<b>Type an order</b> — one party at a time: party, tab, items, qty × unit weight.'
      ])}
      ${tip('Duplicates and possible repeats are always asked before adding. ' + go('duplicates', 'Why?'))}
      <h4>The party card</h4>
      ${dl([
        ['#12 · ✓ confirmed', 'Order number; ✓ when the confirmation was sent.'],
        ['Received / Confirmed / Loaded / Dispatched / Delayed', 'Where the order is now.'],
        ['Hold', 'Keeps this batch off vehicles, with a reason and an until date. Tap again to release.'],
        ['Due date', 'The date the party needs it. Shows on the Dashboard when near.'],
        ['✎', 'Edit items, qty, order date and order note. <b>Tab</b> goes to the next box: item, qty, unit wt, total, remark. <b>+ Add item line</b> puts the cursor in the new line. Each box is saved when you leave it; press <b>✓ Done</b> to finish.'],
        ['Godown collected', 'The party picked it up. Recorded in the Plan log and reports.'],
        ['Req delivery – CLT&amp;KNR', 'Ask the other branch to deliver. ' + go('requests', 'More')],
        ['Cancel order', 'The party cancelled. Recorded in Party history with the reason.'],
        ['Remove', 'For a mistake only (wrong paste, typed twice). <b>Not</b> recorded.'],
        ['🕒 note (blue)', 'Order note from a bracket in the party name, e.g. (tomorrow need). Screen only.'],
        ['📝 note (amber)', 'Permanent party note from Parties &amp; map.']
      ])}
      ${warn('Party cancelled? Use <b>Cancel order</b>, not Remove — Remove leaves no record.')}` },

    { id: 'reader', group: 'Daily', title: 'Order Reader & the tray', views: ['orders'],
      line: 'Reading WhatsApp orders and sending them into Logistics Desk.',
      body: `${steps([
        'In <b>Orders</b> press <b>Order Reader</b>. It opens over the tool.',
        'Check the bar: <b>Desk: EKM</b> and <b>Reader: EKM ✓</b> must match. Red ✗ = the reader is set to the other company — change it in the reader first.',
        'Paste the WhatsApp text, press <b>Read orders</b> and wait for the spinner to finish (press once).',
        'Fix every orange line, then press <b>Send to Logistics Desk</b>.',
        'The window closes and the lines are added. Only duplicates, repeats, and parties already on hand under another tab are asked.'
      ])}
      ${dl([
        ['From Order to Sheet (tray)', 'A batch that could not be added at once waits here. <b>Do:</b> press <b>Check &amp; add</b>, or <b>Reject…</b> with a reason.'],
        ['Pick a tab', 'The reader used a tab this sheet does not have. <b>Do:</b> choose the right tab.'],
        ['already on hand under X', 'The party already has orders under another tab. Ticked = add under the new tab anyway.'],
        ['← Back / Open in Chrome', 'Back closes the reader. Open in Chrome opens the full reader (Master List, Setup).']
      ])}` },

    { id: 'duplicates', group: 'Daily', title: 'Duplicates & possible repeats', views: ['orders'],
      line: 'Why the tool asks about some lines before adding them.',
      body: `${dl([
        ['Duplicate', 'The same party, item, qty and date is already in Orders. Unticked = skipped. <b>Do:</b> leave unticked unless the party really ordered it twice.'],
        ['Possible repeat', 'Same party, item and qty under a date up to 3 days apart (e.g. Saturday and Monday). Often the same order sent again. <b>Do:</b> tick only if it is a new order.']
      ])}
      ${tip('Skipped lines are still listed in the Upload log, so nothing is lost.')}` },

    { id: 'confirm', group: 'Daily', title: 'Confirm orders', views: ['confirm'],
      line: 'Sending each party its order confirmation on WhatsApp.',
      body: `<p>Every party gets one card per day orders were added.</p>
      ${steps([
        'Press <b>Order Confirm</b>. WhatsApp opens with the message ready.',
        'Press send in WhatsApp. The card fades: "✓ Confirmed 10:42 · name".',
        'Press <b>Next unconfirmed</b> to go on.'
      ])}
      ${dl([
        ['No number', 'WhatsApp opens to pick the chat. <b>Do:</b> type the number in the box and press <b>Save to party</b>.'],
        ['EN / ML', 'Message language for this party (kept for next time).'],
        ['Send update', 'Lines were added or changed after confirming. <b>Do:</b> send the update message.'],
        ['Undo', 'Puts the card back if you did not really send it.'],
        ['Clear / Clear all confirmed', 'Hides cards already done.']
      ])}
      ${tip('The tool cannot see whether WhatsApp really sent it. Messages stay in Reports → Party history.')}` },

    { id: 'plan', group: 'Logistics', title: 'Build plan', views: ['plan'],
      line: 'Putting parties onto vehicles.',
      body: `${steps([
        'Press <b>Add vehicle</b> (or start one from Dashboard → Possible plans) and pick the vehicle type.',
        'Tap the vehicle\'s routes. Open <b>Exclude routes</b> to keep parties of a route off (crossed out = not pulled).',
        'Press <b>Pull … waiting</b>: every waiting party on those routes comes onto the vehicle.',
        'Arrange: drag cards, or use ↑ ↓, <b>Move to…</b>, <b>Take off</b>. Take single items off with ×.',
        'Go to <b>2 Final plan</b>.'
      ])}
      <h4>On each card</h4>
      ${dl([
        ['3D / 21D', 'Age of the party\'s oldest order on hand.'],
        ['24-11 · 21 days · #6 (grey/amber line)', 'Lines from different order batches, oldest first. Amber = 7+ days old.'],
        ['NO MAP SPOT / NO PLACE', 'Map route cannot find this shop exactly. <b>Do:</b> add its map link in Parties &amp; map.'],
        ['URGENT / Urgent button', 'Marks the stop urgent (red edge).'],
        ['On hold', 'This batch is held; it is not pulled.'],
        ['n more items not on this vehicle', 'Some of this party\'s lines are elsewhere or left off.'],
        ['×2 (dotted)', 'Tap to load less than ordered (e.g. 60 of 120).']
      ])}
      ${list([
        '<b>☐ Select parties</b> — tap cards to pick many, then add them to a vehicle at once, or <b>Ask CLT&amp;KNR…</b>.',
        '<b>Clear vehicle</b> — takes every party back to Not placed yet.',
        '<b>Publish plan</b> — shares your plan with other devices; until then your Build plan is only on this device.'
      ])}
      ${go('vehicle-info', 'What the numbers on a vehicle mean')} · ${go('maps', 'Map route')}` },

    { id: 'vehicle-info', group: 'Logistics', title: 'Vehicle numbers on Build plan', views: ['plan'],
      line: 'The weight bar, sheet limit, wire tonnage and warnings on each vehicle.',
      body: `${dl([
        ['Green bar · 14 stops · 6,673.5 kg · 3,726.5 kg free', 'Load against the vehicle\'s capacity. Red = over capacity: take something off.'],
        ['95/350 sheets', '12 ft weldmesh sheets on the vehicle / the most it takes (set in Setup → Vehicle types). Red = too many.'],
        ['Chain link 24', 'Chain link (GI, Tata, PVC, nylon Ch) on the vehicle in full rolls: 50 ft = 1, 15 mtr = 1, so a 33 ft piece is 0.7. A qty without ft or mtr is taken as rolls. <b>Compact</b> is not counted. Hold the mouse on it to see each item.'],
        ['Wire &amp; nails 1.15 t', 'MS wire, GI wire, binding and barbed wire and nails on the vehicle. Under 1 t it shows kg.'],
        ['· 1 item no weight (yellow)', 'A line with no weight is not in the kg total, so the real load is more. <b>Do:</b> hover to see which, and add its weight in Orders (✎).'],
        ['▸ 3 without exact map spot', 'Tap to see which parties Map route finds only by town name. <b>Do:</b> add their map link in Parties &amp; map.'],
        ['· 1 without place (red)', 'A party with no place at all — Map route cannot put it on the map.'],
        ['n party also on another vehicle', 'The same party is on two vehicles. <b>Do:</b> check that is meant.'],
        ['Pick this vehicle\'s routes above', 'No route chosen yet, so Pull cannot work.']
      ])}` },

    { id: 'maps', group: 'Logistics', title: 'Map route & Route from Maps', views: ['plan', 'out'],
      line: 'Sending a vehicle\'s stops to Google Maps and reading the route back.',
      body: `<h4>Map route</h4>
      <p>Opens Google Maps with the vehicle's stops in order, by car. A stop with a saved exact spot goes to the shop; others are found by place + pincode + district.</p>
      <h4>Route from Maps</h4>
      ${steps([
        'In Google Maps (Chrome), change the order or the stops if you like.',
        'Copy the address bar link and press <b>Route from Maps</b> on the vehicle. Paste it, press <b>Read the link</b>.',
        'Check each row. Wrong stop? Pick the right one in its box — the party that had it moves to "Not found" and gets its own box.',
        'Press <b>Use this delivery order</b>. Press <b>Save the ticked spots</b> to keep exact spots.'
      ])}
      ${dl([
        ['Yellow row', 'You changed this stop in Google Maps; the tool matched it by the stops around it. Check the party.'],
        ['a town / area, not the shop', 'The stop is a town name, so its spot is the town centre. Not ticked — tick only if it really is the shop.'],
        ['✓ already saved', 'This party already has that exact spot.']
      ])}
      ${tip('Nothing changes until you press a button.')}` },

    { id: 'final', group: 'Logistics', title: 'Final plan', views: ['out'],
      line: 'Checking the loading list, then Excel / copy and Add to log.',
      body: `<p>One table per vehicle, in loading order: number 1 goes into the truck first and comes out last.</p>
      ${dl([
        ['&lt;&gt; (between Qty and Weight/unit)', 'Opens 2 empty columns (WH, BB2) for that vehicle, to write which godown each item loads from. While open they go into Download Excel, Copy and print. Click a column name to rename it (all plans). <b>›‹</b> closes them again.'],
        ['✎ (after an item)', 'Adds a bracket note to the item, e.g. (already billed). It goes into Copy and Excel.'],
        ['Kolenchery Delivery (amber) + ( )', 'The line\'s note from the order. Click it to select and copy, or press <b>( )</b> to put it in the bracket.'],
        ['Map route / Route from Maps', go('maps', 'See Map route')],
        ['Copy Plan n', 'Copies the table for pasting into Excel or WhatsApp.'],
        ['Download Excel', 'The loading list as an .xlsx file (opens on iPhone too).'],
        ['Add to log', 'Records the vehicle as sent and starts its Plan log entry.']
      ])}
      ${tip('Place is shown on screen and print for reference; it is left out of Copy and Excel.')}` },

    { id: 'log', group: 'Logistics', title: 'Plan log', views: ['log'],
      line: 'Recording what went out and updating Orders when the vehicle is back.',
      body: `${steps([
        'When the vehicle is back, open its entry.',
        'Fill the vehicle no. and driver if missing.',
        'For anything that did not go: enter what stayed on the truck (a whole party, or one item\'s balance). <b>Qty gone</b> shows what went.',
        'Press <b>Apply delivery</b>, then press it again to confirm. Orders shrink by what went; delivered lines leave Orders.'
      ])}
      ${dl([
        ['Loaded / gone kg', 'Weight that went on the vehicle / was delivered.'],
        ['Reopen', 'Undoes an applied entry.'],
        ['Clear log', 'Lines were already deleted from the sheet by hand. Marks it done without changing anything.'],
        ['+ Add a party', 'Adds a party delivered on that trip as well.'],
        ['+ Record a vehicle sent outside the tool', 'For a vehicle planned outside the tool: tick parties and lines → one applied entry.'],
        ['📲 Tell parties', 'Opens the dispatch messages again. ' + go('tell', 'More')]
      ])}
      ${tip('Nothing changes in Orders until you press Apply delivery and confirm.')}` },

    { id: 'tell', group: 'Logistics', title: 'Tell party messages', views: ['log', 'orders'],
      line: 'The WhatsApp panel offered after Apply delivery, Hold and Cancel order.',
      body: `${dl([
        ['Dispatched', 'After Apply delivery: vehicle no., driver and phone, what went, and "To follow later" for what stayed.'],
        ['Delayed', 'After Hold with a reason or date.'],
        ['Cancelled', 'After Cancel order: the cancelled items and reason.']
      ])}
      ${list(['Press the party\'s number to open WhatsApp with the message; press send there.', '<b>Skip</b> if no message is needed; <b>Undo</b> brings it back.', 'Every message is kept in Reports → Party history.'])}
      ${tip('Change the wording in Setup → Party messages.')}` },

    { id: 'r-party', group: 'Reports', title: 'Party history', views: ['rparty'],
      line: 'Every delivery, cancellation and message for each party.',
      body: `${list([
        'Pick the <b>Period</b> (or Custom dates DD-MM-YYYY) and <b>Find party</b>.',
        'Open a party: each trip with date, vehicle, driver and kg, then its items.',
        '<b>Item contains</b> finds when a party last got an item.',
        '<b>Messages to the party</b> lists confirmations and dispatch messages sent.',
        'Tick <b>Include loads not yet confirmed</b> to also see vehicles not applied in the Plan log (tagged NOT CONFIRMED).'
      ])}` },

    { id: 'r-item', group: 'Reports', title: 'Item history', views: ['ritem'],
      line: 'How much of each item went out, to whom and when.',
      body: `${list(['Sort by Most kg / Most deliveries / Latest / A–Z.', 'Open an item to see each party and every delivery.', 'Same spellings are added together; bracket notes are ignored.'])}` },

    { id: 'r-vehicle', group: 'Reports', title: 'Vehicle & driver trips', views: ['rveh'],
      line: 'Trips per vehicle or per driver.',
      body: `${list(['Pick the period, then open a vehicle or driver to see each trip with its parties and items.', 'Weight and % of capacity show how full each trip was.'])}` },

    { id: 'r-day', group: 'Reports', title: 'Day-wise', views: ['rday'],
      line: 'Each day\'s trips, and the WhatsApp day summary.',
      body: `${list(['Each day: vehicles in delivery order with driver and vehicle no.', 'The WhatsApp day summary sends the date, vehicle · driver and party names.'])}` },

    { id: 'stock', group: 'Reports', title: 'Stock required', views: ['stock'],
      line: 'What is needed for the orders on hand, against current stock.',
      body: `${steps(['In <b>Paste current stock</b>, copy the item name and qty columns from the stock Excel and paste. Each figure replaces the old one.', 'Read the list: each item with the qty needed and parties.'])}
      ${dl([
        ['Tab / Route / In vehicle', 'Needed for all orders by tab, by route, or only what is loaded on Build plan vehicles.'],
        ['short n', 'Stock is n less than needed.'],
        ['enough for this load', 'Stock covers it.'],
        ['21-11: 10 · 24-11: 14', 'The same item ordered on two dates, oldest first.'],
        ['Copy list', 'Copies what is on screen.']
      ])}
      ${tip('After pasting, only Plan log deliveries count the stock down.')}` },

    { id: 'setup-sync', group: 'Master', title: 'Setup – Google Sheet sync & backup', views: ['routes'],
      line: 'Connecting this device to the sheet, and backups.',
      body: `<p>Orders, masters, the plan and the log are saved in the Google Sheet, so phone and PC show the same data. You can also type orders straight into the sheet's order tabs.</p>
      ${dl([
        ['Web app URL', 'Already filled in for each company. <b>Do:</b> leave it.'],
        ['Secret key', 'Only needed before people are added. After that, the login is enough.'],
        ['Device name', 'Shown in the sheet\'s ACCESS LOG (e.g. Office PC). <b>Do:</b> give each device a clear name.'],
        ['Copy sync report', 'Copies the sync details. <b>Do:</b> send it to Paul when sync has a problem.'],
        ['Order to Sheet on this computer', 'Shows which Order Reader version this browser has.'],
        ['Download backup', 'One file with everything. Only for emergencies; restoring is in Admin.']
      ])}` },

    { id: 'setup-lists', group: 'Master', title: 'Setup – vehicles, routes, tabs', views: ['routes'],
      line: 'The lists the plan uses.',
      body: `${dl([
        ['Vehicle numbers &amp; drivers', 'Vehicle numbers, drivers and their phone numbers (used in driver WhatsApp).'],
        ['Route library', 'Every route name. Parties are tagged with these.'],
        ['Vehicle types', 'Capacity in kg and <b>max sheets</b> (12 ft) for each type. Empty max = no limit.'],
        ['Sheet tabs', 'The order tabs of the sheet (KOTTAYAM, TVM…).'],
        ['Route combinations', 'The route groups you send a vehicle on (Ptta + Ktm + Idukki). Each shows on the Dashboard as a possible plan.']
      ])}
      ${tip('Vehicles, drivers and vehicle types are the same for both companies.')}` },

    { id: 'setup-messages', group: 'Master', title: 'Setup – Party messages & theme', views: ['routes'],
      line: 'WhatsApp wording for parties, and the screen colours.',
      body: `${dl([
        ['Message / language', 'Pick the kind (Order confirmed, changed, Dispatched, Delayed, Cancelled) and English or Malayalam, then edit the wording.'],
        ['Blanks', '{party} {orderNo} {date} {items} {company}; Dispatched also {vehicle} {driver} {driverPhone} {pending}; Delayed {reason} {newDate}; Cancelled {reason}. The tool fills them in.'],
        ['Next order number', 'The number the next order gets.'],
        ['Theme', 'Green, Blue, Red, Brown or Night (dark). Only this device; printing is always white.']
      ])}` },

    { id: 'parties', group: 'Master', title: 'Parties & map', views: ['parties'],
      line: 'Each party\'s routes, place, map spot, phone and note.',
      body: `${dl([
        ['Routes', 'Which vehicles can pull the party. No route = never planned.'],
        ['Place / pincode', 'Used by Map route when there is no exact spot.'],
        ['Map link or spot', 'Paste the shop\'s Google Maps link or coordinates. A link with coordinates gives an exact spot.'],
        ['✓ exact spot / link · no spot yet / by name', 'How Map route will find this party.'],
        ['Contact number', 'Used for WhatsApp messages and tap-to-call.'],
        ['Note (📝)', 'Shows next to the party everywhere on screen.'],
        ['English msg / Malayalam msg', 'Language of this party\'s messages.'],
        ['Delivery - Kallara', 'A site of the party with its own routes and tab.']
      ])}
      ${list(['Filter chips: tap once = only those (green), again = the opposite (red), again = off.', 'District of each route (top) helps Google pick the right town when two have the same name.'])}
      ${go('spots', 'Getting exact spots')}` },

    { id: 'spots', group: 'Master', title: 'Exact map spots', views: ['parties'],
      line: 'Getting the shop\'s exact spot when only a short map link is saved.',
      body: `<p>A short <b>maps.app.goo.gl</b> link has no coordinates, so the tool cannot read it.</p>
      <h4>One by one (Exact spots card)</h4>
      ${steps(['Press <b>1 · Open map</b>. The shop opens in a new tab.', 'Wait until the map loads, then press ' + k('Ctrl+L') + ' and ' + k('Ctrl+C') + ' there.', 'Come back and press <b>2 · Take from clipboard</b>. The spot is saved and the next party shows.'])}
      ${list(['<b>Undo</b> takes back the last one; <b>Skip</b> goes on; <b>Stop</b> ends.', 'Outside Kerala is warned — check the link.'])}
      ${tip('Many at once: <b>Copy the links with no exact spot</b> → paste into the Map spot finder sheet → <b>Find spots</b> → copy its rows back → <b>Check these spots</b> → <b>Save the ticked spots</b>.')}` },

    { id: 'uploads', group: 'Master', title: 'Upload log & missing orders', views: ['uploads'],
      line: 'Every paste added, and finding lines that went missing.',
      body: `<p>Every paste or send is listed, newest first. Open one to see each line and where it is now: on hand, on a vehicle, dispatched, delivered or deleted. Skipped duplicates are listed too.</p>
      <h4>Find missing orders</h4>
      ${steps(['Pick a period and press <b>Find missing orders</b>.', 'It lists lines no longer in Orders with no record — usually rows deleted straight from the sheet.', 'Tick lines, then <b>Put back</b> (back in Orders) or <b>Record as gone…</b> (a Plan log entry).'])}
      ${tip('A row typed into the sheet by hand and deleted again leaves nothing to find.')}` },

    { id: 'admin', group: 'Master', title: 'Admin', views: ['admin'],
      line: 'PIN-locked tools for logins, repairs and cleaning up.',
      body: `<p>Opens with the Admin PIN. It locks again when you leave.</p>
      ${dl([
        ['People (logins)', 'Add a name and PIN for everyone. Adding the same name again changes the PIN. Saved in both sheets.'],
        ['Possible duplicate parties', '<b>Check for duplicates</b>, then <b>Keep name 1 / 2</b> to merge (orders, plans, routes, spot, phone and note all move), or <b>Not the same</b>.'],
        ['Clear data', 'Clears one kind of data. Download a backup first; ↶ undoes it straight after.'],
        ['Restore from a backup file', 'Puts back a downloaded backup.'],
        ['Sync clashes', 'The same field changed on two devices: what was kept and what was dropped.'],
        ['Restore points', 'The last 12 copies of this device from before sheet changes came in. If something went missing after a sync, download or put back.'],
        ['Replace the sheet with this device', 'Only for repairs. Overwrites the sheet with this device. <b>Do:</b> ask Paul first.'],
        ['Change admin PIN', 'Changes the Admin PIN.']
      ])}
      ${warn('Clear data and Replace the sheet change the shared data for everyone. Each needs a second press.')}` },

    { id: 'trouble', group: 'Start', title: 'Something looks wrong', views: [],
      line: 'Common problems and what to check first.',
      body: `${dl([
        ['A party is not pulled onto the vehicle', 'Check: its routes include one of the vehicle\'s routes; no crossed-out route of the vehicle is on the party; the batch is not on hold; it is not already on another vehicle.'],
        ['The kg total looks low', 'Look for <b>· item no weight</b> on the vehicle — a line has no weight.'],
        ['An order I added is not in the sheet', 'Wait for the badge to turn green. Yellow = tap it to send. Still missing: Upload log → Find missing orders.'],
        ['Other people\'s changes do not show', 'The tool checks every half minute. Tap the sync badge, or reload the page.'],
        ['The site did not update after a change', 'Check the version at the bottom of the side menu. Reload the page; on a phone close and reopen the app.'],
        ['Map goes to the wrong town', 'Add the shop\'s map link in Parties &amp; map, or set the district of the route.'],
        ['Something I entered went missing after sync', 'Admin → Restore points: download the copy from before, check, put back.']
      ])}
      ${tip('Still stuck? Press <b>Copy sync report</b> in Setup and send it to Paul with a screenshot.')}` }
  ];

  /* ---------- the pane ---------- */
  const CSS = `
  #hpPane{position:fixed;top:0;right:0;bottom:0;width:min(440px,100vw);z-index:2147483000;display:none;flex-direction:column;
    background:var(--panel,#fff);color:var(--ink,#141a22);border-left:1px solid var(--edge,#c7d6e6);box-shadow:-8px 0 28px rgba(0,0,0,.18);
    font:14px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  #hpPane.open{display:flex}
  #hpPane *{box-sizing:border-box}
  .hp-head{display:flex;align-items:center;gap:6px;padding:8px 10px;background:var(--green-dk,#125532);color:#fff}
  .hp-head b{flex:1;font-size:15px}
  .hp-head button{background:rgba(255,255,255,.14);color:#fff;border:0;border-radius:6px;min-width:32px;height:30px;font-size:16px;cursor:pointer}
  .hp-head button:disabled{opacity:.35;cursor:default}
  .hp-search{padding:8px 10px;border-bottom:1px solid var(--edge,#c7d6e6);background:var(--panel2,#f2f6fb)}
  .hp-search input{width:100%;padding:7px 9px;border:1px solid var(--edge2,#9fb6cd);border-radius:6px;font:inherit;background:var(--panel,#fff);color:var(--ink,#141a22)}
  .hp-body{flex:1;overflow:auto;padding:10px 14px 30px}
  .hp-grp{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mute,#57687c);margin:12px 0 4px}
  .hp-item{display:block;width:100%;text-align:left;background:none;border:0;border-radius:6px;padding:6px 8px;cursor:pointer;color:inherit;font:inherit}
  .hp-item:hover,.hp-item:focus{background:var(--tint,#e3f3e8);outline:none}
  .hp-item b{display:block;font-size:14px}.hp-item span{display:block;font-size:12.5px;color:var(--mute,#57687c)}
  .hp-topic h3{margin:4px 0 2px;font-size:18px;color:var(--head-ink,#125532)}
  .hp-topic .hp-line{color:var(--mute,#57687c);margin:0 0 10px}
  .hp-topic h4{margin:14px 0 4px;font-size:14px}
  .hp-steps,.hp-list{margin:4px 0 8px;padding-left:22px}.hp-steps li,.hp-list li{margin:3px 0}
  .hp-dl{margin:6px 0}.hp-dl dt{font-weight:700;margin-top:8px}.hp-dl dd{margin:1px 0 0 12px;color:var(--ink,#141a22)}
  .hp-tip{background:#fff6dd;border-left:4px solid var(--amber,#f0a020);padding:7px 10px;border-radius:4px;margin:10px 0;color:#4a3a10}
  .hp-warn{background:#fdecec;border-left-color:var(--alert,#c62828);color:#5a1515}
  #hpPane kbd{display:inline-block;padding:0 5px;border:1px solid var(--edge2,#9fb6cd);border-bottom-width:2px;border-radius:4px;font:12px ui-monospace,Consolas,monospace;background:var(--panel2,#f2f6fb)}
  #hpPane a{color:var(--info,#2563eb)}
  .hp-back{display:inline-block;margin-bottom:6px;font-size:13px}
  .hp-foot{font-size:11.5px;color:var(--mute,#57687c);padding:6px 14px;border-top:1px solid var(--edge,#c7d6e6)}
  .hp-none{color:var(--mute,#57687c);padding:8px}
  html[data-theme="night"] .hp-tip{background:#3d3214;color:#f7de97}
  html[data-theme="night"] .hp-warn{background:#4a1d1d;color:#f3b0b0}
  @media (max-width:640px){#hpPane{width:100vw;border-left:0}}
  @media print{#hpPane{display:none!important}}`;

  let pane, body, search, backB, fwdB, titleEl;
  let hist = [], pos = -1;   // topic history for ◀ ▶ ('' = the list)

  const byId = id => TOPICS.find(t => t.id === id);
  const plain = h => String(h).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').toLowerCase();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function contextTopic() {
    try { const id = typeof window.HELP_CONTEXT === 'function' ? window.HELP_CONTEXT() : ''; return byId(id) ? id : ''; } catch (e) { return ''; }
  }
  function currentView() { try { return typeof window.HELP_VIEW === 'function' ? window.HELP_VIEW() : ''; } catch (e) { return ''; } }

  function build() {
    if (pane) return;
    const st = document.createElement('style'); st.id = 'hpCss'; st.textContent = CSS; document.head.appendChild(st);
    pane = document.createElement('aside'); pane.id = 'hpPane'; pane.setAttribute('role', 'dialog'); pane.setAttribute('aria-label', 'Help');
    pane.innerHTML = `<div class="hp-head"><button data-hp="back" title="Back" aria-label="Back">◀</button><button data-hp="fwd" title="Forward" aria-label="Forward">▶</button>
      <b>Help</b><button data-hp="list" title="All topics" aria-label="All topics">☰</button><button data-hp="close" title="Close (Esc)" aria-label="Close">✕</button></div>
      <div class="hp-search"><input type="search" placeholder="Search help…" aria-label="Search help"></div>
      <div class="hp-body"></div><div class="hp-foot">F1 opens help · Esc closes · Help v${HELP_VERSION}</div>`;
    document.body.appendChild(pane);
    body = pane.querySelector('.hp-body'); search = pane.querySelector('input'); titleEl = pane.querySelector('.hp-head b');
    backB = pane.querySelector('[data-hp="back"]'); fwdB = pane.querySelector('[data-hp="fwd"]');
    pane.addEventListener('click', e => {
      const b = e.target.closest('[data-hp]'); if (b) { e.preventDefault(); act(b.dataset.hp); return; }
      const t = e.target.closest('[data-hp-topic]'); if (t) { e.preventDefault(); show(t.dataset.hpTopic, true); }
    });
    search.addEventListener('input', () => renderList(search.value));
    search.addEventListener('keydown', e => { if (e.key === 'Enter') { const f = body.querySelector('[data-hp-topic]'); if (f) f.click(); } });
  }
  function act(a) {
    if (a === 'close') close();
    else if (a === 'back' && pos > 0) { pos--; paint(hist[pos]); }
    else if (a === 'fwd' && pos < hist.length - 1) { pos++; paint(hist[pos]); }
    else if (a === 'list') show('', true);
  }
  function show(id, push) {
    if (push) { hist = hist.slice(0, pos + 1); if (hist[hist.length - 1] !== id) hist.push(id); pos = hist.length - 1; }
    paint(id);
  }
  function paint(id) {
    backB.disabled = pos <= 0; fwdB.disabled = pos >= hist.length - 1;
    if (!id) { search.value = ''; titleEl.textContent = 'Help'; renderList(''); body.scrollTop = 0; return; }
    const t = byId(id); if (!t) { renderList(''); return; }
    titleEl.textContent = 'Help · ' + t.title;
    body.innerHTML = `<a href="#" class="hp-back" data-hp="list">☰ All topics</a><div class="hp-topic"><h3>${t.title}</h3><p class="hp-line">${t.line}</p>${t.body}</div>`;
    body.querySelectorAll('[data-help]').forEach(a => { a.setAttribute('data-hp-topic', a.getAttribute('data-help')); a.removeAttribute('data-help'); });
    body.scrollTop = 0;
  }
  function renderList(q) {
    q = String(q || '').trim().toLowerCase();
    const v = currentView();
    const words = q.split(/\s+/).filter(Boolean);
    const match = t => !words.length || words.every(w => (t.title + ' ' + t.line).toLowerCase().includes(w) || plain(t.body).includes(w));
    const found = TOPICS.filter(match);
    if (!found.length) { body.innerHTML = '<div class="hp-none">Nothing found. Try another word, e.g. "hold", "sync", "map".</div>'; return; }
    const item = t => `<button class="hp-item" data-hp-topic="${t.id}"><b>${t.title}</b><span>${t.line}</span></button>`;
    let html = '';
    const here = v ? found.filter(t => t.views.includes(v)) : [];
    if (here.length && !words.length) html += '<div class="hp-grp">This screen</div>' + here.map(item).join('');
    const rest = found.filter(t => !here.includes(t) || words.length);
    if (words.length) html += '<div class="hp-grp">' + found.length + ' found</div>' + rest.map(item).join('');
    else ['Start', 'Daily', 'Logistics', 'Reports', 'Master'].forEach(g => {
      const gs = rest.filter(t => t.group === g); if (gs.length) html += '<div class="hp-grp">' + g + '</div>' + gs.map(item).join('');
    });
    body.innerHTML = html;
  }

  function open(id) {
    build();
    id = id && byId(id) ? id : (contextTopic() || 'start');
    pane.classList.add('open'); search.value = ''; hist = []; pos = -1; show(id, true);
    document.documentElement.classList.add('hp-open');
    setTimeout(() => { try { search.focus({ preventScroll: true }); } catch (e) {} }, 30);
  }
  function close() {
    if (!pane) return; pane.classList.remove('open'); document.documentElement.classList.remove('hp-open');
  }
  const isOpen = () => !!pane && pane.classList.contains('open');

  /* F1 anywhere (also stops Chrome's own help page), Esc closes — caught first so the page's own Esc does not also act */
  window.addEventListener('keydown', e => {
    if (e.key === 'F1') { e.preventDefault(); e.stopPropagation(); isOpen() ? close() : open(); }
    else if (e.key === 'Escape' && isOpen()) { e.preventDefault(); e.stopPropagation(); close(); }
  }, true);
  window.addEventListener('help', e => e.preventDefault());   // old IE/Edge F1 event
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-help],[data-help-open]'); if (!a || (pane && pane.contains(a))) return;
    e.preventDefault(); open(a.getAttribute('data-help') || '');
  });

  window.LDHelp = { open, close, isOpen, version: HELP_VERSION, topics: TOPICS };
})();
