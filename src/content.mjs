// Page content for the HB Drywall Repair site.
// HB Drywall Repair is a free referral (lead-generation) service, NOT a contractor.
// Copy describes what good drywall work looks like and what to expect from the matched pro.
// Never write "we patch / we install / our crew": the work is done by independent licensed contractors.
// Every service page carries its own copy, FAQs and local notes so no two pages are swaps of each other.

export const areas = {
  neighborhoods: [
    'Huntington Harbour', 'Downtown & Main Street', 'Seacliff', 'Edwards Hill',
    'Bolsa Chica', 'Sunset Beach', 'Southeast HB', 'Central Park area',
  ],
  zips: ['92646', '92647', '92648', '92649'],
  nearby: [
    { name: 'Fountain Valley', wiki: 'https://en.wikipedia.org/wiki/Fountain_Valley,_California' },
    { name: 'Westminster', wiki: 'https://en.wikipedia.org/wiki/Westminster,_California' },
    { name: 'Seal Beach', wiki: 'https://en.wikipedia.org/wiki/Seal_Beach,_California' },
    { name: 'Costa Mesa', wiki: 'https://en.wikipedia.org/wiki/Costa_Mesa,_California' },
    { name: 'Newport Beach', wiki: 'https://en.wikipedia.org/wiki/Newport_Beach,_California' },
    { name: 'Garden Grove', wiki: 'https://en.wikipedia.org/wiki/Garden_Grove,_California' },
  ],
};

export const services = [
  {
    slug: 'drywall-hole-crack-repair',
    alt: 'Damaged wall with peeling texture and exposed patch area',
    short: 'Holes & Cracks',
    icon: 'hole',
    img: 'damaged-wall-texture',
    blurb: 'Doorknob holes, nail pops, stress cracks over doors and windows, dents from moving day. Get a local pro to patch, feather and texture it so you can’t find it.',
  },
  {
    slug: 'water-damage-drywall-repair',
    alt: 'Water dripping onto a wet surface from a leak',
    short: 'Water Damage Repair',
    icon: 'drop',
    img: 'water-damage-drip',
    blurb: 'Stained ceilings and soft walls from roof, water heater, supply line or A/C drain leaks. Wet board cut out, checked for mold, and rebuilt clean.',
  },
  {
    slug: 'drywall-texture-matching',
    alt: 'Paint roller applying primer over a repaired drywall wall',
    short: 'Texture Matching',
    icon: 'texture',
    img: 'paint-roller-finish',
    blurb: 'Orange peel, knockdown, skip trowel, sand swirl or smooth Level 5. Find a finisher who can match what’s already on your walls.',
  },
  {
    slug: 'popcorn-ceiling-removal',
    alt: 'Bright living room with smooth, freshly finished walls and ceiling',
    short: 'Popcorn Ceiling Removal',
    icon: 'ceiling',
    img: 'finished-living-room',
    blurb: 'Out with the 1970s acoustic ceiling. Tested for asbestos first, masked, scraped, skimmed smooth and primed for paint.',
  },
  {
    slug: 'drywall-installation',
    alt: 'Garage with new drywall hung, taped and first coat of mud',
    short: 'Drywall Installation',
    icon: 'board',
    img: 'garage-drywall-taped',
    blurb: 'Garage conversions, remodels, new walls and ADUs. Get quotes to hang, tape, mud and finish to the level your project needs.',
  },
];

const finePrint = 'Typical Huntington Beach ranges, not a quote. Your price is set by the contractor after they see photos or the wall.';

// ---------- Service pages ----------
export const servicePages = {
  'drywall-hole-crack-repair': {
    answer: 'Drywall hole and crack repair in Huntington Beach typically costs $150 to $350 for nail pops, small holes and doorknob holes, including texture matching, and $300 to $650 for larger patches. Recurring settling cracks that need re-taping run $250 to $500. Most small patches take one or two short visits, and a licensed local contractor sets the final price.',
    title: 'Drywall Hole & Crack Repair in Huntington Beach, CA',
    description: 'Get matched with a local drywall pro for holes, nail pops and cracks in Huntington Beach. Typical cost from $150. Free, no-obligation estimates.',
    h1: 'Drywall Hole & Crack Repair in Huntington Beach',
    lede: 'Got a hole, a crack or a dent in your drywall (or sheetrock)? Tell us what happened and we’ll connect you with a licensed local pro who can patch it so the wall looks like nothing ever happened.',
    hero: 'damaged-wall-texture',
    serviceType: 'Drywall patching and crack repair',
    sections: [
      {
        h2: 'What a drywall pro can fix',
        list: [
          'Doorknob and furniture holes, from fist-size up to a couple of feet',
          'Nail pops and screw pops along seams and ceilings',
          'Hairline and stress cracks above doors, windows and archways',
          'Corner bead dents and cracked outside corners',
          'Holes left by plumbers, electricians, and TV or cable installs',
          'Anchor holes and wall damage when you move out (to protect your deposit)',
        ],
      },
      {
        h2: 'Why cracks keep coming back, and how a pro stops it',
        html: `<p>Huntington Beach sits on a mix of sandy coastal soil and old wetland fill, and a lot of the city’s homes went up in the 1960s and ’70s building boom. Houses that age move a little with the seasons, and drywall cracks almost always start at the weak corners of doors and windows. Smearing spackle over a crack fills it for a few months, then it opens back up.</p>
<p>A proper repair opens the crack up, beds fiberglass or paper tape across it, and feathers joint compound wide so the wall can flex without showing a line. Then the texture is rebuilt and spot-primed so the repair takes paint like the rest of the wall. Ask any contractor you talk to how they handle recurring cracks. That answer tells you a lot.</p>`,
      },
      {
        h2: 'Typical cost',
        html: `<ul class="price-list">
<li><span>Nail pops / small dings (a handful)</span><b>$150 – $300</b></li>
<li><span>Doorknob-size hole, patched & textured</span><b>$175 – $350</b></li>
<li><span>Several holes in one room or larger patch</span><b>$300 – $650</b></li>
<li><span>Recurring settling crack, re-taped</span><b>$250 – $500</b></li>
</ul>
<p class="fine">${finePrint} Painting is usually a separate line item.</p>`,
      },
    ],
    faqs: [
      ['How long does a drywall patch take?', 'Most small patches take one visit of 2–4 hours. Larger patches need joint compound to dry between coats, so plan on two short visits on back-to-back days.'],
      ['Will I be able to see the patch?', 'Not if it’s done right. A good finisher feathers the compound wide, re-creates the existing texture and spot-primes before paint. Flat paint hides repairs best; satin and semi-gloss show more, so sometimes repainting the full wall is the better call.'],
      ['Will someone come out for just one hole?', 'Usually, yes. Many local drywall pros take small jobs, though some have a minimum charge. Bundling a few repairs into one visit is the best way to lower the cost per patch.'],
      ['How do you patch a hole in drywall?', 'Small holes (under about 2 inches) get a mesh patch and joint compound. Larger holes are cut to a clean square and backed with a new piece of drywall, then taped, mudded in thin coats, sanded and textured to match.'],
      ['Is a drywall crack a sign of a structural problem?', 'Usually not. Hairline cracks at the corners of doors and windows are normal settling. Cracks wider than about 1/4 inch, stair-step cracks, doors that start sticking, or cracks that keep growing can point to foundation movement. Have a structural engineer look at those before any cosmetic repair.'],
      ['Is sheetrock the same as drywall?', 'Yes. Drywall, sheetrock and gypsum board are the same material. Sheetrock is a brand name that many people use for all of it.'],
    ],
  },

  'water-damage-drywall-repair': {
    answer: 'Repairing water-damaged drywall in Huntington Beach typically costs $450 to $900 for a stained ceiling section and $500 to $1,100 for a wall section, including new board, texture and primer. The leak must be fixed and the area dry first. Soft, sagging or crumbly drywall has to be cut out and replaced, not painted over.',
    title: 'Water Damage Drywall & Ceiling Repair in Huntington Beach',
    description: 'Water-stained or sagging drywall ceiling? Get matched with a local pro to cut out wet board and rebuild. Typically $450–$1,100. Free estimates.',
    h1: 'Water Damage Drywall Repair in Huntington Beach',
    lede: 'A stained ceiling or a soft spot in the wall means water got where it shouldn’t. Once the leak is fixed, a drywall pro removes the damaged board and rebuilds it dry, solid and invisible. We’ll connect you with one.',
    hero: 'water-damage-drip',
    serviceType: 'Water damaged drywall repair',
    sections: [
      {
        h2: 'Signs your drywall has water damage',
        list: [
          'Yellow or brown rings on the ceiling',
          'Bubbling, peeling or blistering paint',
          'Sagging ceiling board or soft, crumbly wall',
          'Musty smell near bathrooms, laundry rooms or the water heater closet',
          'Baseboards swelling or tape seams lifting',
        ],
      },
      {
        h2: 'Water-stained ceiling repair',
        html: `<p>A brown ring on the ceiling is the most common sign of a leak. If the leak is fixed and the board is still hard and dry, a small stain can sometimes be sealed with a stain-blocking primer and repainted. If the ceiling drywall is soft, sagging or bulging, it has to be cut out and replaced.</p>
<p><b>A sagging ceiling can be holding water and may come down.</b> Keep people and pets out from under it, shut off the water if you can, and call a plumber or roofer first.</p>`,
      },
      {
        h2: 'What a proper water damage repair looks like',
        html: `<ol class="steps-inline">
<li><b>Leak confirmed fixed.</b> A good pro checks with a moisture meter before closing anything up. If the source is still active, a plumber or roofer comes first.</li>
<li><b>Wet and stained board cut out.</b> Stains bleed through paint, and wet gypsum loses its strength, so it’s removed back to dry, solid material.</li>
<li><b>Cavity checked.</b> Studs, joists and insulation are checked for mold or rot. More than surface mold means a licensed remediation company should handle it first.</li>
<li><b>Rebuilt.</b> New board (moisture-resistant where it makes sense), tape, mud, texture match, then a stain-blocking primer.</li>
</ol>`,
      },
      {
        h2: 'Coastal homes and moisture',
        html: `<p>Ocean air keeps Huntington Beach homes more humid than inland Orange County, especially under the May Gray and June Gloom marine layer. Bathrooms without a strong exhaust fan, slab-on-grade homes near the wetlands, and older copper supply lines all commonly lead to water damage in coastal homes. For rebuilt bathroom and laundry walls, ask about moisture- and mold-resistant board.</p>
<p>Filing an insurance claim? Ask the contractor for photos of the damage and an itemized estimate for your adjuster.</p>`,
      },
      {
        h2: 'Typical cost',
        html: `<ul class="price-list">
<li><span>Ceiling stain, small section replaced (up to ~4×4 ft)</span><b>$450 – $900</b></li>
<li><span>Wall section cut out and replaced</span><b>$500 – $1,100</b></li>
<li><span>Large ceiling area or multiple rooms</span><b>$1,200+</b></li>
</ul>
<p class="fine">${finePrint} Usually includes removal, new board, finishing, texture and primer. Leak repair, mold remediation and painting are separate.</p>`,
      },
    ],
    faqs: [
      ['Should I fix the leak before getting drywall quotes?', 'You can request quotes any time. But the leak has to be fixed and the area dry before the wall is closed up, or you’ll be paying for the repair twice.'],
      ['Can you just paint over a water stain?', 'Regular paint won’t hold back a water stain; it bleeds right through. A small, dry stain can sometimes be sealed with a stain-blocking primer. If the board is soft, sagging or crumbly, it has to be replaced.'],
      ['How do you fix water-damaged drywall?', 'Fix the leak first and let the area dry. Then cut out the stained or soft board back to dry material, check the studs and insulation for mold, install new drywall, tape and finish it, match the texture, and prime with a stain-blocking primer before paint.'],
      ['Does homeowners insurance cover water-damaged drywall?', 'It depends on your policy and the cause. Sudden, accidental leaks like a burst supply line are often covered. Slow leaks and maintenance problems often are not. Ask the contractor for photos and an itemized estimate for your adjuster.'],
      ['What about mold?', 'Drywall with minor surface staining is usually just removed and replaced. Larger mold growth should be handled by a licensed mold remediation company before the drywall is rebuilt.'],
    ],
  },

  'drywall-texture-matching': {
    answer: 'Drywall texture matching in Huntington Beach is usually included in the price of a repair. Retexturing a full wall typically runs $400 to $900, and a smooth Level 5 skim coat costs $1,200 to $3,000 per room. The most common local textures are orange peel, knockdown and skip trowel, and a good finisher tests the match on scrap board first.',
    title: 'Drywall Texture Matching in Huntington Beach, CA',
    description: 'Find a Huntington Beach drywall pro to match orange peel, knockdown, skip trowel or Level 5 smooth so patches disappear. Free estimates.',
    h1: 'Drywall Texture Matching in Huntington Beach',
    lede: 'The patch is easy. Making it disappear is the hard part. Get connected with a local finisher who can match the texture already on your walls and ceilings, from a single drywall patch blended into knockdown to a whole room skim coated smooth.',
    hero: 'paint-roller-finish',
    serviceType: 'Drywall texture matching and retexturing',
    sections: [
      {
        h2: 'Common drywall textures and finishes',
        html: `<div class="tex-grid">
<div><h3>Orange peel</h3><p>Fine, bumpy spray texture that looks like the skin of an orange. One of the most common wall finishes in Orange County homes.</p></div>
<div><h3>Knockdown</h3><p>Splattered mud flattened with a knife into flat-topped islands. Common on ceilings and in homes built from the 1980s on.</p></div>
<div><h3>Skip trowel</h3><p>Hand-troweled, Spanish-style finish with smooth patches between skips. Common in Mediterranean-style homes.</p></div>
<div><h3>Sand swirl & hand textures</h3><p>Older or custom finishes that have to be reproduced by hand. A good finisher tests on scrap board first.</p></div>
<div><h3>Smooth (Level 5)</h3><p>A full skim coat for a flat, modern wall with no visible seams, even in raking light.</p></div>
<div><h3>Retexture a whole room</h3><p>Going from heavy knockdown to smooth or a light orange peel to update a room.</p></div>
</div>`,
      },
      {
        h2: 'How a pro gets an invisible match',
        list: [
          'Looks at the wall in daylight and raking light to read the pattern, size and spacing',
          'Adjusts compound thickness, spray pressure and tip size, or the knife and trowel stroke',
          'Tests on a scrap of board before touching your wall',
          'Blends the edges past the patch so there’s no “halo”',
          'Spot-primes so the texture takes paint like the rest of the wall',
        ],
      },
      {
        h2: 'Typical cost',
        html: `<ul class="price-list">
<li><span>Texture matched over a single repair</span><b>Usually included</b></li>
<li><span>Retexture one wall</span><b>$400 – $900</b></li>
<li><span>Smooth (Level 5) skim coat, per room</span><b>$1,200 – $3,000</b></li>
</ul>
<p class="fine">${finePrint} Wall height, furniture moving and the condition of the existing surface all affect price.</p>`,
      },
    ],
    faqs: [
      ['How do you match drywall texture?', 'Identify the pattern (orange peel, knockdown, skip trowel and so on) in raking light, match the compound thickness and the spray or tool settings, test on a scrap of board, then blend the edges past the patch and prime it so it takes paint evenly.'],
      ['Can textured walls be made smooth?', 'Yes. The walls are skim-coated to a Level 5 finish. It takes a few coats with dry time between them, so a typical room takes 2–3 days.'],
      ['Why does my old patch still show?', 'Usually the texture is the wrong size, the edges weren’t feathered, or the patch wasn’t primed and the paint dried with a different sheen. A good finisher fixes all three.'],
      ['Does the whole wall need to be repainted?', 'Not always. If you have leftover paint and it hasn’t faded much, spot-painting can work. With older or sun-faded paint, repainting corner to corner gives the cleanest result.'],
    ],
  },

  'popcorn-ceiling-removal': {
    answer: 'Popcorn ceiling removal in Huntington Beach typically costs $2.50 to $5.00 per square foot, or about $400 to $750 for a 12×12 bedroom, including a smooth skim coat and primer. Ceilings installed before the mid-1980s should be lab tested for asbestos first ($50–$100 per sample), and positive ceilings must be removed by a licensed abatement contractor.',
    title: 'Popcorn Ceiling Removal in Huntington Beach, CA',
    description: 'Get quotes for popcorn ceiling removal in Huntington Beach: asbestos test first, then scrape, skim coat and prime. Typically $2.50–$5.00/sq ft.',
    h1: 'Popcorn Ceiling Removal in Huntington Beach',
    lede: 'Popcorn ceilings collect dust, hide cracks badly, and date a house instantly. Tell us about your ceilings and we’ll connect you with a local pro who can take them down to a smooth, modern finish.',
    hero: 'finished-living-room',
    serviceType: 'Popcorn ceiling removal',
    sections: [
      {
        h2: 'Asbestos testing comes before any scraping',
        html: `<p>Popcorn (acoustic) ceilings installed before the mid-1980s can contain asbestos. Huntington Beach grew fast in the 1960s and ’70s, so a lot of homes here fall in that window. South Coast AQMD Rule 1403 sets asbestos survey and work rules for renovations, and a lab test is the only way to know what’s in your ceiling.</p>
<p>A responsible contractor has a sample tested by an accredited lab before any scraping starts. If it comes back positive, removal has to be done by a licensed, registered asbestos abatement contractor, and the drywall finisher smooths the ceiling after they’re done. Be wary of anyone who offers to scrape an untested pre-1985 ceiling.</p>`,
      },
      {
        h2: 'What the removal process looks like',
        list: [
          'Lab test of the ceiling material',
          'Furniture cleared or covered, floors and walls sealed with plastic',
          'Texture misted and scraped down to the board',
          'Dings repaired, loose seams re-taped and nail pops set',
          'Skim coat for a smooth ceiling (or a light knockdown if you prefer)',
          'Sanded with dust control, primed and left paint-ready',
        ],
      },
      {
        h2: 'Typical cost',
        html: `<ul class="price-list">
<li><span>Asbestos lab test</span><b>$50 – $100 per sample</b></li>
<li><span>Removal + smooth finish, per sq ft</span><b>$2.50 – $5.00</b></li>
<li><span>Average 12×12 bedroom</span><b>$400 – $750</b></li>
</ul>
<p class="fine">${finePrint} Asbestos abatement, if needed, is quoted separately by a licensed abatement contractor.</p>`,
      },
    ],
    faqs: [
      ['How much does popcorn ceiling removal cost?', 'In Huntington Beach, removal plus a smooth finish typically runs $2.50 to $5.00 per square foot, or about $400 to $750 for a 12×12 bedroom. An asbestos lab test adds $50 to $100 per sample, and abatement, if needed, is quoted separately.'],
      ['How long does popcorn ceiling removal take?', 'A single room is usually done in 1–2 days. A whole house runs 3–6 days depending on square footage and how much skim coating the ceiling needs.'],
      ['Is it really that messy?', 'Scraping is messy. That’s why the room should be sealed in plastic, the floors covered, and the space cleaned up every day. Ask your contractor how they handle dust.'],
      ['Can I stay home during the work?', 'Usually, as long as the ceiling tested negative for asbestos. Most crews work one room or zone at a time and keep the rest of the house usable.'],
    ],
  },

  'drywall-installation': {
    answer: 'New drywall in Huntington Beach typically costs $2.75 to $4.50 per square foot to hang, tape and finish to Level 4, and a two-car garage runs about $4,000 to $8,000 for walls and ceiling. Garage conversions and ADUs need a City of Huntington Beach building permit, and the finish level should be written on your estimate.',
    title: 'Garage & ADU Drywall Installation | Huntington Beach',
    description: 'Get quotes from local pros to hang, tape and finish drywall for garages, ADUs and remodels in Huntington Beach. Typically $2.75–$4.50/sq ft.',
    h1: 'Drywall Installation in Huntington Beach',
    lede: 'From a single new wall to a full garage conversion, get connected with a licensed local drywall contractor to hang and finish board that’s flat, straight and ready for paint.',
    hero: 'garage-drywall-taped',
    serviceType: 'Drywall installation and finishing',
    sections: [
      {
        h2: 'Installation projects local pros handle',
        list: [
          'Garage drywall and garage-to-living-space conversions',
          'ADU and room addition drywall',
          'Kitchen and bathroom remodels (including moisture-resistant board)',
          'New partition walls, closets and soffits',
          'Garage-to-house separation built to code (typically 1/2" board on shared walls, 5/8" Type X under living space)',
          'Re-drywalling after plumbing, electrical or insulation upgrades',
        ],
      },
      {
        h2: 'Finish levels, explained',
        html: `<p>Drywall finishes are graded Level 0 through Level 5. Garages and utility spaces are often fine at <b>Level 2–3</b>. Most living spaces with texture are finished to <b>Level 4</b>. Smooth walls, high-gloss paint and rooms with strong window light need <b>Level 5</b>, a full skim coat over the whole surface. Make sure the finish level is written on any estimate you accept, so you know exactly what you’re paying for.</p>`,
      },
      {
        h2: 'Typical cost',
        html: `<ul class="price-list">
<li><span>Hang, tape & finish (Level 4), per sq ft of board</span><b>$2.75 – $4.50</b></li>
<li><span>Two-car garage, walls & ceiling</span><b>$4,000 – $8,000</b></li>
<li><span>Single new wall with door opening</span><b>$800 – $1,800</b></li>
</ul>
<p class="fine">${finePrint} Framing, insulation, permits and painting are usually separate. Garage conversions and ADUs need City of Huntington Beach permits.</p>`,
      },
    ],
    faqs: [
      ['Does a drywall contractor do the framing too?', 'Some do, many don’t. Drywall specialists focus on hanging, taping, finishing and texture. For framing, insulation and permits you may need a general contractor. Mention it in your request and we’ll match you accordingly.'],
      ['How long does a garage take?', 'A typical two-car garage is hung in a day and finished over 3–4 more days to allow drying between coats.'],
      ['What thickness of drywall is used?', 'Half-inch for most walls. Where code requires fire resistance, like a garage ceiling under a bedroom, 5/8-inch Type X is used. Moisture-resistant board goes in wet areas. Your plans and the city inspector set the exact requirement.'],
      ['Do I need a permit for drywall work?', 'Patching and replacing damaged drywall generally doesn’t. Garage conversions, ADUs, additions and work that changes framing, electrical or plumbing need a City of Huntington Beach building permit, usually pulled by the owner or general contractor.'],
      ['What’s the difference between a Level 4 and Level 5 finish?', 'Level 4 has three coats of compound on joints and screws and suits textured walls and flat paint. Level 5 adds a thin skim coat over the whole surface for smooth walls, glossy paint or rooms with strong side light.'],
    ],
  },
};

// ---------- Home page FAQs ----------
export const homeFaqs = [
  ['How much does drywall repair cost in Huntington Beach?', 'Drywall repair in Huntington Beach typically costs $150 to $350 for small holes and nail pops, $300 to $650 for larger patches with texture matching, and $500 to $1,100 for water-damaged sections that need new board. The final price depends on size, texture and access, and the contractor sets it after seeing photos or the wall.'],
  ['Is there any cost to use this site?', 'No. Requesting an estimate is free and there’s no obligation. You only pay the contractor, and only if you decide to hire them.'],
  ['How does HB Drywall Repair work?', 'You tell us what needs fixing. We pass your request to a licensed, independent drywall contractor who serves your part of Huntington Beach, and they contact you to give you a quote. The service is free for homeowners, and you’re never obligated to hire anyone.'],
  ['How should I check a contractor before hiring?', 'For jobs over $1,000 in labor and materials, California requires a CSLB license. Ask for the license number and look it up free at cslb.ca.gov, ask about insurance, and get the price, scope and finish level in writing before work starts.'],
  ['What areas are covered?', 'All of Huntington Beach (92646, 92647, 92648, 92649), including Huntington Harbour, Downtown, Seacliff, Edwards Hill and Sunset Beach, plus Fountain Valley, Westminster, Seal Beach, Costa Mesa, Newport Beach and Garden Grove.'],
  ['Is sheetrock the same as drywall?', 'Yes. Drywall, sheetrock and gypsum board are the same material. Sheetrock is a brand name, so “sheetrock repair” and “drywall repair” are the same job.'],
  ['Are you a drywall contractor?', 'No. HB Drywall Repair is a free referral service. All work is quoted, performed and guaranteed by independent contractors, who may pay us a fee for the introduction. You make your agreement directly with the contractor.'],
];

// ---------- Pricing guide ----------
export const costGuide = {
  slug: 'drywall-repair-cost-huntington-beach',
  short: 'Pricing Guide',
  title: 'Drywall Repair Cost in Huntington Beach (2026 Guide)',
  description: 'What drywall repair costs in Huntington Beach: holes, cracks, water damage, texture matching, popcorn ceilings and new drywall, plus what changes the price.',
  h1: 'Drywall Repair Cost in Huntington Beach',
  lede: 'Straight answers on what drywall work typically costs in Huntington Beach, what drives the price up or down, and how to get an accurate quote fast.',
  hero: 'paint-roller-finish',
  answer: 'Most single drywall repairs in Huntington Beach cost <b>$150 to $1,100</b>. Nail pops and small holes run $150–$350, larger patches with texture matching $300–$650, and water-damaged sections that need new board $450–$1,100. Popcorn ceiling removal is about $2.50–$5.00 per sq ft, and new drywall is $2.75–$4.50 per sq ft hung and finished.',
  table: [
    ['Nail pops & small dings (a few)', '$150 – $300', 'drywall-hole-crack-repair'],
    ['Doorknob-size hole, patched & textured', '$175 – $350', 'drywall-hole-crack-repair'],
    ['Several holes or a patch up to ~2 ft', '$300 – $650', 'drywall-hole-crack-repair'],
    ['Recurring crack, re-taped', '$250 – $500', 'drywall-hole-crack-repair'],
    ['Water-stained ceiling section replaced', '$450 – $900', 'water-damage-drywall-repair'],
    ['Water-damaged wall section replaced', '$500 – $1,100', 'water-damage-drywall-repair'],
    ['Retexture one wall', '$400 – $900', 'drywall-texture-matching'],
    ['Smooth Level 5 skim coat, per room', '$1,200 – $3,000', 'drywall-texture-matching'],
    ['Popcorn ceiling removal, per sq ft', '$2.50 – $5.00', 'popcorn-ceiling-removal'],
    ['New drywall hung & finished, per sq ft', '$2.75 – $4.50', 'drywall-installation'],
    ['Two-car garage, walls & ceiling', '$4,000 – $8,000', 'drywall-installation'],
  ],
  sections: [
    {
      h2: 'What changes the price',
      list: [
        '<b>Size and number of repairs.</b> One trip for five patches costs far less than five trips.',
        '<b>Texture.</b> Smooth walls and hand textures like skip trowel take more time to blend than orange peel.',
        '<b>Ceilings and height.</b> Ceiling and stairwell work needs ladders or scaffolding and goes slower.',
        '<b>Water damage.</b> Cutting out wet board, drying time and stain-blocking primer add steps.',
        '<b>Access and prep.</b> Moving furniture, masking floors and working around cabinets or fixtures adds time.',
        '<b>Paint.</b> Most repairs are left primed. Matching and painting the full wall is usually extra.',
      ],
    },
    {
      h2: 'DIY or hire a drywall contractor?',
      html: `<p>A nail pop or a hole smaller than a quarter is a reasonable DIY job with a tub of spackle and a putty knife. Hire it out when the hole is bigger than your hand, the wall has texture you need to match, the damage came from water, or it’s on a ceiling. Those are the jobs where a DIY patch usually still shows after paint.</p>
<p>In California, any job over $1,000 in labor and materials has to be done by a contractor licensed with the CSLB. You can check any license for free at <a href="https://www.cslb.ca.gov/" rel="noopener" target="_blank">cslb.ca.gov</a>.</p>`,
    },
    {
      h2: 'What a good drywall quote should include',
      list: [
        'The exact areas being repaired, with rough sizes',
        'The texture to be matched and the finish level (for example, Level 4 with orange peel)',
        'Whether primer and paint are included, and whose paint is used',
        'Cleanup, dust protection and how many visits it takes',
        'The contractor’s CSLB license number for any job over $1,000',
      ],
    },
    {
      h2: 'How to get an accurate quote fast',
      list: [
        'One wide photo of the wall or ceiling so the contractor can see the room and texture',
        'One close-up of the damage with a tape measure or a dollar bill for scale',
        'Where the water came from, if it’s a leak, and whether it’s been fixed',
        'Whether you want it painted or just primed and paint-ready',
      ],
    },
  ],
  faqs: [
    ['Is there a minimum charge for small drywall repairs?', 'Many contractors have one. Most single-hole repairs land in the $150–$350 range because a patch needs a few coats with drying time in between. Bundling several repairs into one visit is the best way to lower the cost per patch.'],
    ['Does the price include paint?', 'Usually the repair is left primed and paint-ready, and painting is a separate line on the estimate. You can also paint it yourself with your existing paint.'],
    ['Why do drywall repair prices vary so much?', 'Most of the cost is labor and return trips, not materials. Texture, ceiling height, water damage and how many coats the patch needs to disappear make the biggest difference.'],
  ],
};
