/* =========================================================
   PartyBala — Two-Stage Party Vendors Directory + Full Profile Page
   Listing View (#vnListingView) <-> Full Profile View (#vnProfileView)
   ========================================================= */
(() => {
  "use strict";

  const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=80`;
  const INR = n => "₹" + Number(n).toLocaleString("en-IN");

  const CATEGORIES = [
    { id: "dj", name: "DJ, Sound & LED", icon: "🎧", img: "img/dj.webp", desc: "JBL Line Array, LED walls, Sufi & club DJs, CO2 cold pyro", from: "₹9,500" },
    { id: "caterers", name: "Caterers & Halwai", icon: "🍽️", img: "img/caterers.webp", desc: "Awadhi feasts, shudh shakahari halwai & live chaat counters", from: "₹480/plate" },
    { id: "pandit", name: "Pandit Ji & Rituals", icon: "🪔", img: "img/pandit.webp", desc: "Vaidik vivah, Griha Pravesh, Satyanarayan katha & full samagri", from: "₹2,500" },
    { id: "decor", name: "Decor & Florists", icon: "🌸", img: "img/decor.webp", desc: "Marigold mandap, balloon arches, neon backdrops & jhoolas", from: "₹4,500" },
    { id: "photo", name: "Photo & Reels Crew", icon: "📸", img: "img/photo.webp", desc: "Candid photography, 4K cinema film, drone & 360° spin booth", from: "₹7,500" },
    { id: "makeup", name: "Mehendi & Bridal MUA", icon: "💅", img: "img/makeup.webp", desc: "Organic Sojat bridal henna, airbrush MUA & kitty makeover bar", from: "₹1,800" },
    { id: "band", name: "Band, Dhol & Baraat", icon: "🥁", img: "img/band.webp", desc: "21-piece brass band, vintage baggi, Punjabi dhol & shehnai", from: "₹5,500" },
    { id: "entertainment", name: "Tent, Anchors & Fun", icon: "🎪", img: "img/entertainment.webp", desc: "Hinglish MCs, magicians, AC German hanger tent & silent DG", from: "₹4,000" }
  ];

  // Category-level rich deliverables & T&C builders so every single one of the 24 vendors has a full, deep profile
  const CAT_GALLERIES = {
    dj: [
      { tab: "Sangeet Rig", title: "LED Mandala Stage & Console", sub: "Pioneer XDJ-XZ console with P3 warm-gold & magenta LED backdrop", src: "img/dj.webp" },
      { tab: "Club Setup", title: "Live Sound & Beam Trussing", sub: "High-SPL JBL VRX array + moving head sharpy beams", src: "img/dj-2.webp" },
      { tab: "Cocktail Deck", title: "Rooftop & Sundowner Vibe", sub: "Outdoor ambient console & warm lounge par lighting", src: U("1694043325785-d841a964257f") },
      { tab: "Crowd Floor", title: "Packed Dance Floor Guarantee", sub: "Seamless Bollywood, Punjabi, Sufi & EDM transitions", src: U("1680459520309-189cf5b22212") }
    ],
    caterers: [
      { tab: "Royal Buffet", title: "Awadhi Copper & Brass Spread", sub: "Traditional hammered handis with saffron biryani & paneer", src: "img/caterers.webp" },
      { tab: "Chaat & Live", title: "Kanpur Chaat & Live Counters", sub: "Aloo tikki, golgappe, pasta & piping hot tandoor station", src: "img/caterers-2.webp" },
      { tab: "Mithai & Bar", title: "Desi Ghee Sweets & Chuski", sub: "Live kesar rabri jalebi, gulab jamun & mocktail bar", src: "img/caterers-3.webp" },
      { tab: "Sit-Down Dining", title: "Clean Crockery & Service", sub: "White-gloved uniformed waiters & sanitized serving lines", src: U("1601050690597-df0568f70950") }
    ],
    pandit: [
      { tab: "Havan Mandap", title: "Shastrokt Havan & Kalash Setup", sub: "Engraved brass havan kund, copper kalash & marigold florals", src: "img/pandit.webp" },
      { tab: "Vivah Pheras", title: "Traditional Mandap Ceremony", sub: "Authentic Vedic mantras explained clearly in Hindi & English", src: "img/decor.webp" },
      { tab: "Satvik Prashad", title: "Pooja Thali & Samagri Kit", sub: "Complete sealed roli, akshat, mouli, ghee & dry fruits box", src: U("1585937421612-70a008356fbe") },
      { tab: "Family Gathering", title: "Peaceful Courtyard Rituals", sub: "Timely completion keeping elders & children comfortable", src: U("1621801306185-8c0ccf9c8eb8") }
    ],
    decor: [
      { tab: "Genda Mandap", title: "Fresh Marigold & Velvet Drapes", sub: "Lush yellow-orange marigold cascades with brass urlis", src: "img/decor.webp" },
      { tab: "Banquet Stage", title: "Jaimala & Floral Backdrop", sub: "Custom couple initials, floral ring & warm fairy lights", src: U("1587271636175-90d58cdad458") },
      { tab: "Theme Lounge", title: "Neon, Pastel & Cabana Decor", sub: "Balloon arches, neon signs & plush lounge corners", src: U("1694043325785-d841a964257f") },
      { tab: "Entrance Gate", title: "Grand Courtyard Welcome", sub: "Decorated phoolon ka gate & candle-lit walkway", src: U("1587271407850-8d438ca9fdf2") }
    ],
    photo: [
      { tab: "Candid & Sparklers", title: "Couple Entry & Sparkler Shots", sub: "Low-light Sony Alpha cinema filming under petal shower", src: "img/photo.webp" },
      { tab: "Drone & Lawn", title: "Aerial Lawn Coverage", sub: "4K DJI drone sweeps across grand wedding lawns", src: U("1587271636175-90d58cdad458") },
      { tab: "Baraat Action", title: "Raw Baraat & Sangeet Energy", sub: "Capturing candid dhol dances & family emotions", src: "img/band.webp" },
      { tab: "Portrait Studio", title: "Editorial Bridal Portraits", sub: "Artistic lighting for jewellery, lehenga & family frames", src: "img/makeup.webp" }
    ],
    makeup: [
      { tab: "Bridal Henna", title: "Intricate Sojat Mehendi Art", sub: "Organic deep-stain henna with kundan & mogra styling", src: "img/makeup.webp" },
      { tab: "Vanity Prep", title: "On-Venue HD & Airbrush Setup", sub: "Ring lights, hygienic brushes & sweat-proof luxury brands", src: U("1767114915989-c6ab3c8fc42e") },
      { tab: "Portrait Moments", title: "Ready-to-Shoot Bridal Look", sub: "Flash-tested makeup for crisp candid wedding photos", src: "img/photo.webp" },
      { tab: "Genda Haldi", title: "Haldi & Mehndi Floral Looks", sub: "Fresh floral jewellery, braids & lightweight glam", src: "img/decor.webp" }
    ],
    band: [
      { tab: "Royal Baraat", title: "Uniformed Brass Band & Dhol", sub: "21-piece band with illuminated floral umbrella chhatris", src: "img/band.webp" },
      { tab: "Dhol Floor Jam", title: "Live Dhol & Sangeet Beats", sub: "High-octane Punjabi dhol synchronization on dance floor", src: "img/dj.webp" },
      { tab: "Gate Welcome", title: "Traditional Awadhi Shehnai", sub: "Respectful live shehnai & petal shower at venue entry", src: "img/decor.webp" },
      { tab: "Night Lights", title: "Groom Entry & Pyrotechnics", sub: "Cold pyro sparkles & coordinated baraat procession", src: "img/dj-2.webp" }
    ],
    entertainment: [
      { tab: "German Hanger", title: "Chandelier AC Hanger Pandal", sub: "Waterproof draped tent with crisp stage & crystal lights", src: "img/entertainment.webp" },
      { tab: "Live Hosting", title: "Anchor, Games & Crowd Energy", sub: "Interactive stage anchor with wireless audio & LED support", src: "img/entertainment-2.webp" },
      { tab: "Lounge Dining", title: "VIP Pagoda & Gala Seating", sub: "Cushioned banquet tables & buffet shelter setups", src: U("1517248135467-4c7edcad34c4") },
      { tab: "Kids & Carnival", title: "Magic, Mascot & Stage Shows", sub: "Clean sanitized props & fun family crowd interaction", src: U("1680459520309-189cf5b22212") }
    ]
  };

  const CAT_DELIVERABLES = {
    dj: [
      { group: "Audio", title: "JBL Line Array Tops & Dual Bass", desc: "Distortion-free clarity for indoor halls & open lawns" },
      { group: "Visuals", title: "P3 LED Wall Backdrop (12×8 ft)", desc: "Custom monogram graphics & beats-synced visuals" },
      { group: "FX", title: "4 Cold Pyro & CO2 Smoke Jets", desc: "Safe smokeless sparkle bursts for Jaimala & Cake" },
      { group: "Lights", title: "8 Moving Head Sharpy + Par Cans", desc: "Warm golden, magenta & ambient dance floor washes" },
      { group: "Mics", title: "4 Wireless UHF Handheld + Lapel Mics", desc: "Dedicated mics for Anchor, Speeches & Sangeet" },
      { group: "Music", title: "Custom Entry & Sangeet Mashups", desc: "Edited bride/groom/birthday tracks ready 48 hrs before" },
      { group: "Console", title: "Pioneer XDJ + Backup Laptop", desc: "Instant song requests + standby backup controller" },
      { group: "Crew", title: "Live Sound Engineer On-Site", desc: "Continuous EQ balancing from start to pack-up" }
    ],
    caterers: [
      { group: "Welcome", title: "Chuski, Masala Chaas & Mojito Bar", desc: "Chilled mocktails & seasonal welcome coolers" },
      { group: "Chaat", title: "Kanpur Aloo Tikki & Golgappe Gali", desc: "Freshly crisp chaat with 5 handmade chutneys" },
      { group: "Starters", title: "Live Tandoor & Chinese Wok", desc: "Piping hot Paneer Tikka, Kebabs & Crispy Corn" },
      { group: "Main", title: "Dal Makhani, Shahi Paneer & Biryani", desc: "Authentic Awadhi spices with separate veg/non-veg kitchens" },
      { group: "Jain", title: "Dedicated No-Onion-Garlic Counter", desc: "Separate utensils cooked strictly by halwai guidelines" },
      { group: "Breads", title: "Live Tawa, Rumali & Butter Naan", desc: "Served fresh & hot directly from tandoor/tawa" },
      { group: "Mithai", title: "Hot Kesar Rabri Jalebi & Rasmalai", desc: "Prepared in pure desi ghee with crushed pistachios" },
      { group: "Service", title: "Crockery, Chafing & Waiter Team", desc: "Uniformed stewards, bone-china & spotless clear-up" }
    ],
    pandit: [
      { group: "Samagri", title: "Sealed Vaidik Pooja Samagri Trunk", desc: "Roli, chandan, supari, mauli, cow ghee & havan samidha" },
      { group: "Kalash", title: "Copper Kalash, Mango Leaves & Nariyal", desc: "Ready sthapana before guest arrival" },
      { group: "Pheras", title: "Dual-Language Mantra Explanation", desc: "Clear Hindi & English meaning of all 7 Vachans" },
      { group: "Muhurat", title: "Personalized Panchang Muhurat Check", desc: "Exact auspicious timing verified with family gotra" },
      { group: "Havan", title: "Smokeless Desi Ghee & Samidha Kit", desc: "Designed cleanly for indoor AC halls or courtyards" },
      { group: "Vastu", title: "Vastu Shanti & Navgrah Sthapana", desc: "Complete Ganesh-Lakshmi & Kalash pujan for new spaces" },
      { group: "Checklist", title: "10-Day Advance Parivaar Prep Sheet", desc: "WhatsApp PDF telling family exact fruits/flowers to keep" },
      { group: "Punctual", title: "Early Reporting (45 Mins Prior)", desc: "Pandit Ji arrives before muhurat with zero dakshina pressure" }
    ],
    decor: [
      { group: "Stage", title: "Custom Floral / Pastel Main Stage", desc: "Fresh genda/rose garlands or modern neon backdrop" },
      { group: "Entry", title: "Grand Welcome Arch & Walkway", desc: "Flower pillars, fairy lights & personalized welcome board" },
      { group: "Mandap", title: "4-Pillar Rajwada Mandap & Seating", desc: "Crimson velvet drapes, brass bells & bridal armchairs" },
      { group: "Haldi", title: "Marigold Jhoola & Brass Urli Props", desc: "Yellow-white theme cushions, umbrellas & petal bowls" },
      { group: "Lighting", title: "Warm Fairy-Light & Edison Canopies", desc: "Atmospheric golden glow across dining & lounge lawn" },
      { group: "Tables", title: "Centerpieces & Chair Sashes", desc: "Coordinated table runners, tealights & balloon clusters" },
      { group: "Selfie", title: "Insta-Ready Photo Booth Corner", desc: "Ring-lit custom monogram frame for guests & reels" },
      { group: "Clean-Up", title: "Next-Morning Prompt Dismantling", desc: "Complete teardown & floral sweep-up without venue hassle" }
    ],
    photo: [
      { group: "Candid", title: "Senior Candid Photographer (Sony A7)", desc: "Natural unposed emotions, haldi splashes & baraat joy" },
      { group: "Cinema", title: "4K Gimbal Wedding & Event Film", desc: "Cinematic slow-motion highlight movie with color grade" },
      { group: "Drone", title: "DJI Aerial Lawn & Baraat Shots", desc: "High-angle venue sweep & grand crowd entry shots" },
      { group: "Reels", title: "Dedicated iPhone Vertical Reel Maker", desc: "3–4 trending Instagram reels delivered next morning!" },
      { group: "Booth", title: "360° Spin Booth / Instant Polaroids", desc: "Props trunk + instant WhatsApp video/print souvenirs" },
      { group: "Print", title: "Velvet Karizma 60-Sheet Album", desc: "Curated hand-edited prints in luxury padded box" },
      { group: "Live", title: "Private YouTube Live + 2 Plasma Screens", desc: "So relatives abroad & back-row guests miss nothing" },
      { group: "Cloud", title: "72-Hour Fast Cloud Raw Gallery", desc: "Shareable PIN-protected online link for full family" }
    ],
    makeup: [
      { group: "Henna", title: "100% Organic Sojat Rajasthani Henna", desc: "Chemical-free hand-mixed cones with eucalyptus-clove oil" },
      { group: "Bridal", title: "Custom Couple Portrait & Dulha-Dulhan", desc: "Intricate forearm-to-knee traditional & contemporary motifs" },
      { group: "Luxury", title: "MAC, NARS, Huda & Temptu Airbrush", desc: "Flash-friendly sweat-proof base lasting 14+ hours" },
      { group: "Draping", title: "Saree, Lehenga & Double-Dupatta Set", desc: "Professional hair extensions, floral bun & safety-pinning" },
      { group: "TouchUp", title: "On-Venue Bridal Touch-Up Kit", desc: "Includes blotting sheets, lipstick sample & extra bobby pins" },
      { group: "Siders", title: "Dedicated Mother, Sister & Guest Team", desc: "Parallel artists so nobody misses the varmala or entrance" },
      { group: "Kitty", title: "Live Nail Art, Braid & Gajra Bar", desc: "Fun 3-hour guest pampering pop-up at ladies parties" },
      { group: "Hygiene", title: "Sanitized Brushes & Disposable Applicators", desc: "Fresh beauty blenders & sterilized tools for every client" }
    ],
    band: [
      { group: "Brass", title: "21-Piece Uniformed Royal Brass Band", desc: "Clean sherwani uniforms playing latest Bollywood + classics" },
      { group: "Buggi", title: "4-Horse White Victoria Baggi / Ghodi", desc: "Freshly groomed horse carriage with floral decor" },
      { group: "Dhol", title: "Turbo Punjabi Dhol Players in Pagdis", desc: "High-energy dhol beats for Baraat & Bride entry" },
      { group: "Lights", title: "12–16 LED Floral Chhatri Umbrellas", desc: "Illuminated umbrella canopy around the groom & baraat" },
      { group: "Folk", title: "Banarasi Shehnai & Dholak Geet Singers", desc: "Traditional mangal dhwani for gate welcome & rituals" },
      { group: "Rath", title: "Moving DJ Baraat Rath on Wheels", desc: "Generator-powered road sound + LED dance platform" },
      { group: "Smoke", title: "Colour Smoke Guns & Pyro Walkways", desc: "Dramatic daytime color clouds & evening sparkle tunnel" },
      { group: "Sync", title: "DJ-Synchronized Indoor Entry", desc: "Seamless handoff when baraat enters the banquet floor" }
    ],
    entertainment: [
      { group: "Hanger", title: "Waterproof AC German Hanger Pandal", desc: "All-weather steel truss structure with white/gold drapes" },
      { group: "Power", title: "62–125 kVA Silent DG Backup Set", desc: "Soundproof diesel generator with fuel & operator included" },
      { group: "Cooling", title: "Tower ACs, Desert Coolers & Mist Fans", desc: "Comfortable climate across summer & crowded events" },
      { group: "Host", title: "Charismatic Hinglish Emcee / Anchor", desc: "Engaging family scripts, couple games & crowd management" },
      { group: "Tambola", title: "Custom Party Games, Buzzers & Props", desc: "Curated Kitty/Corporate/Sangeet quizzes & prize hampers" },
      { group: "Kids", title: "Magician, Mascot, Tattoo & Candy Cart", desc: "Skin-safe glitter tattoos & fresh cotton candy station" },
      { group: "Furniture", title: "VVIP Velvet Sofas & Round Banquet Tables", desc: "Gold chiavari chairs, tablecloths & cocktail tables" },
      { group: "Podium", title: "Corporate Stage, Carpets & Stanchions", desc: "Press backdrop, podium mic & VIP queue velvet ropes" }
    ]
  };

  const CAT_TERMS = {
    dj: [
      { title: "Booking Advance & Lock", body: "25% advance confirms your date & locks gear. 50% on setup morning and balance 25% before music begins." },
      { title: "10 PM UP Sound Rule", body: "Kanpur Police norms ke hisaab se open lawn sound raat 10:00 PM sharp par band hota hai; indoor hall DJ 11:30 PM tak chalta hai." },
      { title: "Power & Space Needed", body: "3-phase 15kW clean stabilized power/DG connection at stage side venue/host ki taraf se hona chahiye." },
      { title: "Overtime Extension", body: "Indoor parties mein 11:30 PM ke baad extension ₹2,500/hr par venue permission ke saath mil sakta hai." },
      { title: "Date Shift & Cancel", body: "15+ din pehle batane par 100% advance agle 6 months ki kisi bhi free date par shift ho jata hai." },
      { title: "Zero Hidden Surcharge", body: "Console, wiring, operator stay (local) & transport Kanpur limits mein package mein included hai." }
    ],
    caterers: [
      { title: "Complimentary Tasting", body: "25% booking advance ke baad 4 family members ke liye free menu tasting session arrange hota hai." },
      { title: "Minimum Guarantee Rule", body: "Committed minimum guarantee ya actual plates used — dono mein jo zyada ho uspar final billing hoti hai." },
      { title: "Final Count Cut-Off", body: "Accurate raw material aur prep ke liye final mehmaan count event se 48 ghante pehle lock karna hota hai." },
      { title: "Kitchen Separation", body: "Pure Veg / Jain & Non-Veg counters completely separate kitchens aur alag utensils mein bante hain." },
      { title: "Kids & Staff Plates", body: "5 saal se chhote bacche bilkul free. Drivers/photographers ke liye budget staff thali alag rate par milti hai." },
      { title: "Payment Schedule", body: "25% advance, 50% 7 days prior, aur remaining 25% event night par settle hota hai (5% GST extra)." }
    ],
    pandit: [
      { title: "Muhurat & Reporting", body: "Pandit Ji fixed muhurat se 45 minutes pehle pahunchte hain taaki sthapana shanti se ho sake." },
      { title: "Samagri Responsibility", body: "Samagri-included package mein havan kund, ghee, kalash, samidha sab aata hai — sirf fresh phal/phool/doodh parivaar rakhta hai." },
      { title: "Zero Extra Dakshina Demand", body: "Quote mein likha amount final hai — koi hidden bhog, aachaman ya extra pandit pressure nahi." },
      { title: "Outdoor / Ghats Travel", body: "Kanpur Nagar limits free hai; Bithoor, Unnao ya Shuklaganj ke liye ₹500–₹1,000 cab fee lagti hai." },
      { title: "Cleanliness & Smoke Rule", body: "Indoor AC banquets mein low-smoke samidha & camphor use hota hai taaki fire alarm trigger na ho." },
      { title: "Muhurat Reschedule", body: "Family emergency ya date badalne par bina penalty agle shubh muhurat par transfer milta hai." }
    ],
    decor: [
      { title: "3D Mockup Approval", body: "Advance ke 48 ghante ke andar colors, phool aur backdrop sketch WhatsApp par final approval ke liye bheja jata hai." },
      { title: "Advance & Balance", body: "30% booking par, 50% material dispatch par aur 20% site handover complete hone par dena hota hai." },
      { title: "Rain & Wind Safety", body: "Open lawn setups ke liye waterproof truss & sandbag anchoring hoti hai; barish mein indoor stage cover option ready rehta hai." },
      { title: "Floral Return Policy", body: "Real flowers & helium balloons rental items nahi hain — stage props, sofas aur chandeliers event ke baad crew wapas le jata hai." },
      { title: "Venue Access Time", body: "Hall/lawn décor start karne ke liye venue minimum 6 ghante pehle khali milna zaroori hai." },
      { title: "Zero Teardown Hassle", body: "Subah 9 AM tak poora structure & phool safai ke saath crew hata deta hai." }
    ],
    photo: [
      { title: "Delivery Timelines", body: "24–48 hrs mein 1st Reel & 50 teaser photos; 72 hrs mein raw cloud link; 21 days mein edited film & album." },
      { title: "Booking Payment Split", body: "25% booking par, 50% shoot day par, aur final 25% edited album/video delivery ke samay." },
      { title: "Overtime & Stay", body: "Standard wedding day shift 10 hours ki hoti hai. Late night phere (post 1 AM) ₹2,000/hr nominal overtime." },
      { title: "Drone Flying Rules", body: "Cantt / Airport high-security no-fly zones mein drone permit ke bina nahi udaya ja sakta (stabilizer gimbal replacement milta hai)." },
      { title: "Raw Data Backup", body: "Har camera card dual-slot mirror hota hai aur footage 90 days tak studio cloud par safe rakhi jati hai." },
      { title: "No Travel Fee in Kanpur", body: "Kanpur city limits ke andar local commute bilkul included hai." }
    ],
    makeup: [
      { title: "On-Venue Room Setup", body: "Makeup artist aapke ghar ya venue bridal room mein aate hain — ek accha chair, AC & socket zaroori hai." },
      { title: "100% Safe Organic Henna", body: "Mehendi mein koi black dye ya PPD chemical nahi milaya jata; dark natural stain oil-clove se aata hai." },
      { title: "Slot Lock & Balance", body: "30% non-refundable slot lock advance par timing reserve hoti hai; baaki 70% kaam start hone se pehle." },
      { title: "Trial Look Option", body: "Bridal trial Swaroop Nagar studio par ₹2,500 par available hai (confirm booking mein 100% adjust hota hai)." },
      { title: "Early Morning Calls", body: "Subah 6 AM se pehle bridal call time par ₹1,500 early cab surcharge lagta hai." },
      { title: "Product Authenticity", body: "Sealed original MAC, NARS, Huda & Temptu products use hote hain — koi duplicate copy nahi." }
    ],
    band: [
      { title: "Baraat Distance & Duration", body: "Standard baraat procession 1.5–2 hours ya 1.5 km route cover karti hai from ghurchari point to venue gate." },
      { title: "Road & Traffic Safety", body: "Baggi aur ghodi main busy GT Road par police clearance ke hisaab se safe side lane mein chalti hai." },
      { title: "Animal Welfare Standard", body: "Well-fed healthy mares/horses sirf evening 2-hour max limit tak use hote hain; noisy crackers near animals strictly prohibited." },
      { title: "Rain Protection", body: "Baarish aane par band members & instruments ke liye waterproof covers & chhatri ready rehti hain." },
      { title: "Advance & Confirmation", body: "30% date lock par aur balance 70% ghurchari shuru hone se pehle coordinator ko dena hota hai." },
      { title: "Uniform Discipline", body: "Saare musicians pressed festive uniforms aur turban mein 30 minutes pehle reporting karte hain." }
    ],
    entertainment: [
      { title: "Weather-Proof Guarantee", body: "German Hanger tents wind-braced hote hain; side sidewalls rain ya cold breeze aane par 15 minute mein lock ho jati hain." },
      { title: "Silent DG Diesel Policy", body: "Initial 5 hours DG diesel & operator package mein included; extra hours fuel actual consumption par." },
      { title: "Anchor Script Call", body: "Event se 3 din pehle Anchor ke saath 20-minute Zoom/WhatsApp call par family names & flow finalize hota hai." },
      { title: "Kids Safety Promise", body: "Magician, tattoos & bouncy zones hypoallergenic colours & padded safety mats ke saath chalte hain." },
      { title: "Venue Access & Gate", body: "Truck unloading ke liye 12-ft gate access aur tent build ke liye 24 hours lead time zaroori hai." },
      { title: "Security & Damage", body: "Booked sofas, carpets & mics normal wear-and-tear covered hain; zero hidden labor/loading fee." }
    ]
  };

  // All 24 rich vendors
  const VENDORS = [
    // --- DJ & SOUND ---
    {
      id: "dj-aaryan", cat: "dj", catLabel: "DJ, Sound & LED", area: "Swaroop Nagar", areaGroup: "swaroop-civil",
      rating: "4.9", bookings: "165+", exp: "9 yrs", minPrice: 12000, maxPrice: 45000, priceText: "₹12,000 – ₹45,000", unit: "per event", pricingMode: "event",
      vibeBadge: "Sangeet & Baraat Specialist",
      heroImg: "img/dj.webp",
      events: ["Shaadi", "Sangeet", "Birthday", "Corporate"],
      taglineQuote: "“Sangeet ka floor ek baar jam jaye, toh uncle-aunty bhi 12 baje tak nahi rukte — full bass, zero distortion!”",
      tagline: "Kanpur's high-energy wedding & cocktail DJ with JBL Line Array, P3 LED stage backdrop + live dhol sync.",
      about: "9 saal se Kanpur ke bade lawns (Darbar, Emerald, Landmark, Little Chef) mein Sangeet aur Cocktail nights chalane wali team. Pioneer XDJ-XZ setup, dedicated sound engineer aur cold pyro automation ek hi crew mein milta hai.",
      chips: ["JBL Line Array", "12×8 LED Wall", "CO2 & Cold Pyro", "Bollywood + EDM"],
      scales: [
        { kind: "Sound Coverage", name: "Dual Bass + 4 JBL Tops", cap: "Up to 1,200 Mehmaan · Open Lawn Ready", pct: 95 },
        { kind: "Visual Stage", name: "P3 LED Wall + Trussing", cap: "12×8 ft + Moving Heads + Cold Pyro", pct: 85 }
      ],
      highlights: ["Dedicated sound engineer stays full night on console", "Custom Bride/Groom/Birthday mashups mixed free 48 hrs before", "Seamless wireless sync with Punjabi Dhol players", "Standby backup mixer & laptop carried on every gig"],
      facts: [["Base Hub", "Swaroop Nagar, Kanpur"], ["Coverage", "All Kanpur + Lucknow/Unnao"], ["Team Size", "1 DJ + 3 Audio/Light Techs"], ["Setup Time", "3 hrs before event"], ["Gear Brand", "Pioneer DJ, JBL VRX, Sennheiser"], ["10 PM Law", "Indoor switch-over ready"], ["Lead Time", "7–30 days prior ideal"], ["Payment", "UPI / Bank / GST Bill"]],
      guarantees: ["Zero Distortion Sound", "Standby Console Backup", "Free Entry Song Edit", "On-Time Soundcheck", "Uniformed Audio Crew"],
      tiers: [
        { tag: "House / Birthday", name: "House Party Rig", sub: "Terrace, café or 150-pax indoor bash", items: ["Pioneer Console + 2 JBL Tops + 1 Bass", "2 Wireless Mics + 4 LED Par Lights", "Custom birthday/kitty playlist + 4 hrs"], price: 12000, feat: false },
        { tag: "Sabse Zyada Hit", name: "Sangeet Pro Stage", sub: "200–500 guests · Banquet or Sangeet night", items: ["4 JBL Tops + 2 Dual Subwoofers", "12-ft Light Truss + 6 Moving Heads", "4 Cold Pyro Sparks + Haze + Custom Entry Edit"], price: 24000, feat: true },
        { tag: "Grand Lawn VIP", name: "Royal LED & Pyro Arena", sub: "500–1,500 guests · Full lawn concert feel", items: ["Line Array Sound + P3 12×8 LED Wall", "2 CO2 Jets + 8 Cold Pyro + Confetti Blaster", "4 Wireless Mics + Full Night Sound Engineer"], price: 45000, feat: false }
      ]
    },
    {
      id: "kanpur-bassline", cat: "dj", catLabel: "DJ, Sound & LED", area: "Kakadeo", areaGroup: "kakadeo-west",
      rating: "4.8", bookings: "110+", exp: "7 yrs", minPrice: 9500, maxPrice: 35000, priceText: "₹9,500 – ₹35,000", unit: "per event", pricingMode: "event",
      vibeBadge: "Birthday, Kitty & Corporate Audio",
      heroImg: "img/dj-2.webp",
      events: ["Birthday", "Kitty", "Corporate"],
      taglineQuote: "“Crisp voice mics for corporate townhalls, aur 8 baje ke baad floor-shaking birthday beats!”",
      tagline: "Crisp audio, feedback-free wireless mics & sleek club lighting for birthdays, corporate awards & kitty bashes.",
      about: "Chhoti rooftops se corporate auditoriums tak clean sound dene wala crew. Anchor games, tambola announcements aur DJ dance rounds sab bina mic howling ke handle karte hain.",
      chips: ["4 Wireless UHF Mics", "Sharpy Beam Lights", "Podium + Mic", "Fog & Bubble"],
      scales: [
        { kind: "Compact / Lounge", name: "2 QSC Tops + Sub + 4 Mics", cap: "Up to 250 Guests · Café / Rooftop / Hall", pct: 75 },
        { kind: "Corporate & Club", name: "Podium Audio + Sharpy Rig", cap: "Up to 500 Guests · Townhall + Afterparty", pct: 85 }
      ],
      highlights: ["Sennheiser feedback-free vocal mics for games & speeches", "Zero bulky cables — neat black-draped console table", "Laser + bubble/low-fog option for kids cake-cutting", "Instant Spotify/YouTube family song queue support"],
      facts: [["Base Hub", "Kakadeo, Kanpur"], ["Coverage", "Kanpur Citywide"], ["Team Size", "1 DJ + 2 Sound Techs"], ["Setup Time", "90 mins quick rig"], ["Gear Brand", "QSC, Denon DJ, Sennheiser"], ["Special", "Podium + Collar Mics Ready"], ["Lead Time", "3–15 days prior"], ["Payment", "UPI / Corporate GST"]],
      guarantees: ["Feedback-Free Mics", "Neat Cable Taping", "Kid-Safe Low Fog", "Zero Hidden Freight", "Backup Mic Included"],
      tiers: [
        { tag: "Kitty & Home", name: "Compact Party Box", sub: "25–100 guests · Rooftop, café or drawing room", items: ["2 Compact Tops + DJ Controller", "2 Wireless Mics for Games & Tambola", "Party Par Lighting (4 hrs)"], price: 9500, feat: false },
        { tag: "Sabse Zyada Hit", name: "Corporate & Bash Pro", sub: "100–300 guests · Townhall, awards or 1st birthday", items: ["Podium + 4 Wireless/Lapel Mics", "2 Dual Tops + Subwoofer + Mixer", "Mood Uplights + Smoke/Bubble FX"], price: 18500, feat: true },
        { tag: "Club Night", name: "Kakadeo Club Drop", sub: "250–500 guests · Cocktail or farewell rave", items: ["Club-Grade Rig + 4 Sharpy Beams + Lasers", "LED DJ Booth Facade + Low Fog", "Full 5-Hr Bollywood/Techno Set"], price: 35000, feat: false }
      ]
    },
    {
      id: "nawab-sufi-dj", cat: "dj", catLabel: "DJ, Sound & LED", area: "Civil Lines", areaGroup: "swaroop-civil",
      rating: "4.9", bookings: "95+", exp: "6 yrs", minPrice: 15000, maxPrice: 55000, priceText: "₹15,000 – ₹55,000", unit: "per event", pricingMode: "event",
      vibeBadge: "Live Sufi + Acoustic + Afterparty",
      heroImg: "https://images.unsplash.com/photo-1680459520309-189cf5b22212?auto=format&fit=crop&w=1000&q=80",
      events: ["Shaadi", "Anniversary", "Corporate"],
      taglineQuote: "“Shuruat live Sufi aur ghazal ke saath, aur dinner ke baad seamless upbeat cocktail DJ!”",
      tagline: "Unplugged Sufi vocalists, acoustic percussion/saxophone duo & classy after-hours DJ console.",
      about: "Agar aapko loud shrill DJ nahi balki soulful mehfil chahiye — Civil Lines aur Cantonment ki shaan Nawab Nightz pehle 2 ghante unplugged Sufi/retro chalata hai, phir upbeat Bollywood console par shift karta hai.",
      chips: ["Live Sufi Singer", "Saxophone / Violin", "Warm Stage Par Lights", "Custom Entry Track"],
      scales: [
        { kind: "Acoustic Set", name: "Guitar + Cajon + Vocalist", cap: "Intimate Lawn / Courtyard · 50–250 Guests", pct: 78 },
        { kind: "Full Ensemble", name: "5-Piece Sufi + DJ Console", cap: "Grand Reception / Gala · 200–800 Guests", pct: 92 }
      ],
      highlights: ["Classy 10 PM outdoor acoustic compliance", "Live saxophone or violin during couple entry", "Zero jarring volume jumps during family dinner", "Curated qawwali, retro & modern mashup sets"],
      facts: [["Base Hub", "Civil Lines, Kanpur"], ["Coverage", "Kanpur + Lucknow + Bithoor"], ["Team Size", "3–7 Musicians + Sound Tech"], ["Setup Time", "2.5 hrs soundcheck"], ["Vibe", "Classy, Romantic, Mehfil"], ["Dress Code", "Black Bandhgala / Ethnic"], ["Lead Time", "10–45 days prior"], ["Payment", "Advance + GST Billing"]],
      guarantees: ["Full Acoustic PA Included", "Early Soundcheck", "Zero Lip-Sync Live Music", "Smooth DJ Transition", "Dress-Code Crew"],
      tiers: [
        { tag: "Dinner & Mehndi", name: "Acoustic Duo + DJ", sub: "60–200 guests · Mehndi, anniversary or dinner", items: ["Live Vocalist + Acoustic Guitar", "Warm Stage Lights + PA Sound", "2 Hrs Background Lounge DJ"], price: 15000, feat: false },
        { tag: "Sabse Zyada Hit", name: "5-Piece Sufi Mehfil", sub: "150–450 guests · Engagement, cocktail or reception", items: ["Lead Sufi Singer + Tabla/Cajon + Keys + Guitar", "Complete Stage PA & Warm Wash Lighting", "1 Hr High-Energy Qawwali Medley"], price: 34000, feat: true },
        { tag: "Royal Fusion", name: "Sufi + Sax + Afterparty DJ", sub: "250–800 guests · Full night celebration", items: ["5-Piece Sufi Band + Live Saxophone Entry", "Full JBL Sound + Warm Ambience Rig", "Late-Night Indoor Afterparty DJ"], price: 55000, feat: false }
      ]
    },

    // --- CATERERS & HALWAI ---
    {
      id: "awadhi-zaika", cat: "caterers", catLabel: "Caterers & Halwai", area: "Civil Lines", areaGroup: "swaroop-civil",
      rating: "4.9", bookings: "240+", exp: "14 yrs", minPrice: 650, maxPrice: 1850, priceText: "₹650 – ₹1,850", unit: "per plate", pricingMode: "plate",
      vibeBadge: "Shahi Awadhi · Veg + Non-Veg",
      heroImg: "img/caterers.webp",
      events: ["Shaadi", "Corporate", "Anniversary"],
      taglineQuote: "“Galouti muh mein ghul jaye aur Paneer ki gravy pe mehmano ke haath na rukein — asli Awadhi dastarkhwan!”",
      tagline: "Kanpur's signature shaadi caterer — completely separate Veg & Non-Veg kitchens with authentic Awadhi taste.",
      about: "14 saal ka anubhav aur Civil Lines se Cantt tak 240+ royal weddings. Chahe aapko shahi Paneer Lababdar aur Kanpur Chaat Gali chahiye ya Lucknowi Galouti & Dum Biryani — sab garam-garam live serve hota hai.",
      chips: ["Galouti & Kakori", "12-Item Chaat Gali", "Desi Ghee Mithai", "Uniformed Waiters"],
      scales: [
        { kind: "Mid Gatherings", name: "AC Hall Buffet Crew", cap: "80 – 350 Plates · 15 Stewards + Chef Team", pct: 70 },
        { kind: "Grand Shaadi", name: "Mega Lawn 8-Station Kitchen", cap: "350 – 2,000 Plates · Live Chaat & Tandoor", pct: 98 }
      ],
      highlights: ["100% separate cooking & serving line for Pure Veg & Non-Veg", "Complimentary 4-person menu tasting before finalizing", "Brass handis & sanitized bone-china crockery included", "Dedicated halwai for live Kesar Rabri Jalebi"],
      facts: [["Kitchen Hub", "Civil Lines, Kanpur"], ["Cuisine", "Awadhi, North Indian, Chinese, Chaat"], ["Min Order", "80 Plates"], ["Kitchen Rule", "Separate Veg & Non-Veg Staff"], ["Crockery", "Melamine / Bone-China / Brass"], ["Waiters Ratio", "1 Steward per 15 Guests"], ["Tasting", "Free for 4 Family Members"], ["Lead Time", "7–60 days prior"]],
      guarantees: ["Strict Hygiene Audits", "Separate Veg Kitchen", "Hot Tandoor Service", "Free Menu Tasting", "Zero Shortage Policy"],
      tiers: [
        { tag: "Classic Celebration", name: "Mehfil Veg Buffet", sub: "Min 80 plates · Sagai, corporate & birthday dinner", items: ["2 Welcome Drinks + Soup", "3 Veg Starters + 1 Live Kanpur Chaat Counter", "3 Main Course + Dal Makhani + Pulao + Breads", "2 Desserts (Gulab Jamun + Ice Cream)"], price: 650, feat: false },
        { tag: "Sabse Zyada Hit", name: "Shahi Dual Feast", sub: "Min 120 plates · Separate Veg + Non-Veg counters", items: ["Mocktail Bar + Hot Coffee + 2 Soups", "5 Starters (Paneer, Kebab + Chicken/Mutton Tikka)", "4 Main Course + Dum Biryani + Assorted Breads", "Live Kesar Jalebi + Rasmalai + Ice Cream"], price: 1250, feat: true },
        { tag: "Royal Dastarkhwan", name: "Nawabi 8-Station Spread", sub: "Min 250 plates · Grand shaadi & VIP reception", items: ["Full Mocktail, Chuski & Kashmiri Kahwa Bar", "6 Starters + 6-Item Chaat Gali + Live Pasta/Dimsum", "5 Royal Curries + Galouti + Handi Biryani", "4 Desserts + Live Tawa Mithai + Paan Stall"], price: 1850, feat: false }
      ]
    },
    {
      id: "brijwasi-halwai", cat: "caterers", catLabel: "Caterers & Halwai", area: "Gumti No. 5", areaGroup: "kakadeo-west",
      rating: "4.8", bookings: "310+", exp: "22 yrs", minPrice: 480, maxPrice: 1150, priceText: "₹480 – ₹1,150", unit: "per plate", pricingMode: "plate",
      vibeBadge: "100% Pure Veg · Jain & Satvik",
      heroImg: "img/caterers-2.webp",
      events: ["Pooja", "Family", "Shaadi", "Kitty"],
      taglineQuote: "“Shudh desi ghee, zero pyaaz-lehsun Jain rasoi — Griha Pravesh aur Parivaar Bhoj ke liye Kanpur ka bharosa!”",
      tagline: "100% pure vegetarian, zero-onion-garlic Jain & Satvik pooja thalis cooked in pure desi ghee.",
      about: "Gumti No. 5 ki 22 saal purani Parampara — yahan non-veg aur anda kitchen mein aata hi nahi. Subah ki Griha Pravesh kachori-sabzi ho, Chhappan Bhog ya pure-veg shaadi bhoj, swaad ghar jaisa shudh milta hai.",
      chips: ["100% Pure Veg / Jain", "Chhappan Bhog Thali", "Kesar Rabri Jalebi", "Live Bedmi Poori"],
      scales: [
        { kind: "Home / Pooja", name: "Satvik Bhoj Thali Crew", cap: "40 – 200 Plates · Home, Society or Temple", pct: 68 },
        { kind: "Pure-Veg Vivah", name: "Maharaj Halwai Kitchen", cap: "200 – 1,500 Plates · Pure Ghee Preparation", pct: 95 }
      ],
      highlights: ["100% Vegetarian kitchen & staff — zero cross-contamination", "Complimentary No-Onion-No-Garlic Jain section", "Early morning 7 AM breakfast / hawan prashad delivery", "Traditional pattal/brass thali sit-down Pangat option"],
      facts: [["Kitchen Hub", "Gumti No. 5, Kanpur"], ["Specialty", "Pure-Veg, Jain & Satvik Bhoj"], ["Min Order", "40 Plates"], ["Ghee Used", "100% Pure Desi Ghee"], ["Breakfast Slots", "7:00 AM Onwards Available"], ["Jain Option", "Included at ₹0 Extra"], ["Pangat Setup", "Available for Pooja/Mundan"], ["Lead Time", "3–30 days prior"]],
      guarantees: ["100% Pure-Veg Utensils", "Free Jain Section", "Desi Ghee Verified", "Morning Slots Ready", "Hot Poori/Bhatura Counter"],
      tiers: [
        { tag: "Pooja & Griha Pravesh", name: "Satvik Shagun Bhoj", sub: "Min 40 plates · Griha Pravesh, katha, mundan lunch", items: ["Masala Chaas + Nimbu Shikanji", "Bedmi Poori / Kachori + Aloo Rasedar + Kaddu", "Paneer Makhanwala (No-Onion) + Boondi Raita", "Garam Desi Ghee Halwa / Gulab Jamun"], price: 480, feat: false },
        { tag: "Sabse Zyada Hit", name: "Utsav Pure-Veg Feast", sub: "Min 75 plates · Kitty, godh bharai & anniversary", items: ["2 Welcome Coolers + Hot Filter Coffee", "3 Starters + Live Kanpur Chaat & Dahi Bhalla", "3 Veg Main + Dal Makhani + Jeera Rice + Naan", "Rasmalai + Moong Dal Halwa"], price: 690, feat: true },
        { tag: "Vivah Mahotsav", name: "Maharaj Shahi Thali", sub: "Min 150 plates · Pure-veg wedding & tilak bhoj", items: ["Thandai, Badam Milk & Chuski Bar", "5 Starters + Banarasi Chaat + South Indian", "4 Main Course (Jain Separate) + Assorted Breads", "3 Desi Ghee Desserts + Ice Cream + Paan"], price: 1150, feat: false }
      ]
    },
    {
      id: "swadisht-live", cat: "caterers", catLabel: "Caterers & Halwai", area: "Arya Nagar", areaGroup: "swaroop-civil",
      rating: "4.8", bookings: "145+", exp: "6 yrs", minPrice: 520, maxPrice: 1400, priceText: "₹520 – ₹1,400", unit: "per plate", pricingMode: "plate",
      vibeBadge: "Live Counters, Chaat & Mocktails",
      heroImg: "img/caterers-3.webp",
      events: ["Birthday", "Kitty", "Corporate", "Sangeet"],
      taglineQuote: "“Wood-fired pizza, molecular pani-puri aur dry-ice mocktail flair — bacche aur youth is counter se hila nahi paate!”",
      tagline: "Trendy pop-up counters: wood-fired pizza, momos/dimsum, molecular chaat & flair mocktail bartenders.",
      about: "Birthday bashes, Kitty hi-teas aur modern Sangeet carnivals ke liye banaye gaye stylish live stations. Sab decorative stalls, lighting aur uniformed bartenders ke saath aata hai.",
      chips: ["Live Wood-Fired Pizza", "Molecular Chaat", "Flair Mocktail Bar", "Waffle & Gelato"],
      scales: [
        { kind: "Kitty / Birthday Pop-Up", name: "4 Interactive Live Carts", cap: "35 – 150 Plates · Lawn, Terrace or Hall", pct: 74 },
        { kind: "Carnival Food Bazaar", name: "8 Theme Stations + Bar", cap: "150 – 800 Plates · Sangeet / Corporate", pct: 90 }
      ],
      highlights: ["Eye-catching fairy-lit wooden food carts included", "Dry-ice mocktails & flair bartending show", "Kid-friendly live waffles, pasta & churros", "Zero mess — disposables & porcelain bowls brought by crew"],
      facts: [["Kitchen Hub", "Arya Nagar, Kanpur"], ["Cuisine", "Italian, Asian, Modern Chaat, Desserts"], ["Min Order", "35 Plates"], ["Cart Style", "Fairy-Lit Wooden Pop-Ups"], ["Mocktail Crew", "Flair Bartenders in Bowtie"], ["Kids Menu", "Waffles, Fries, Cheese Pasta"], ["Power Needed", "Standard 16A Sockets"], ["Lead Time", "4–20 days prior"]],
      guarantees: ["Decorative Stalls Included", "Zero Kitchen Mess", "Fresh On-Spot Baking", "Dry-Ice Flair Bar", "Kid-Safe Mocktails"],
      tiers: [
        { tag: "Kitty & Birthday", name: "4-Cart Pop-Up Bar", sub: "Min 35 plates · 3.5 hrs afternoon or evening party", items: ["Flair Mocktail Counter + Cold Coffee", "Live Chaat + Crispy Corn / Nachos", "Live Pasta / Wood-Fired Thin Crust Pizza", "Hot Chocolate Waffle / Brownie Cups"], price: 520, feat: false },
        { tag: "Sabse Zyada Hit", name: "Hi-Tea & Dinner Combo", sub: "Min 60 plates · Milestones & corporate socials", items: ["Welcome Coolers + Espresso / Chai Station", "4 Live Pass-Around Starters + Dimsum", "2 Main Course + Dal Makhani + Rice + Naan", "Gelato Ice Cream + Sizzling Brownie"], price: 880, feat: true },
        { tag: "Sangeet Carnival", name: "Full 8-Station Bazaar", sub: "Min 150 plates · Mehndi, Sangeet & Sundowner", items: ["Flair Bar + Candy Floss + Nitro Pops", "Wood-Fired Pizza + Teppanyaki Noodles + Tacos", "Awadhi Main Course + Live Tandoor", "Belgian Waffle, Jalebi & Paan Shots"], price: 1400, feat: false }
      ]
    },

    // --- PANDIT JI & RITUALS ---
    {
      id: "acharya-devendra", cat: "pandit", catLabel: "Pandit Ji & Rituals", area: "Tilak Nagar", areaGroup: "swaroop-civil",
      rating: "5.0", bookings: "190+", exp: "18 yrs", minPrice: 5100, maxPrice: 21000, priceText: "₹5,100 – ₹21,000", unit: "complete vidhi", pricingMode: "event",
      vibeBadge: "Shastrokt Vaidik Vivah & Tilak",
      heroImg: "img/pandit.webp",
      events: ["Shaadi", "Sagai", "Tilak"],
      taglineQuote: "“Saat pheron ke har vachan ka matlab Hindi-English dono mein — taaki dulha-dulhan aur mehmaan sab dil se jud sakein!”",
      tagline: "Authentic Vaidik Vivah, Roka, Tilak & Pheras with clear bilingual explanation and sealed samagri trunk.",
      about: "18 saal se Kanpur aur Bithoor ke sabse sammaanit Acharyas mein se ek. Modern young couples ko saaton vachanon ka arth pyaar se samjhate hain — bina kisi lambi thakaawat ya extra dakshina demand ke.",
      chips: ["All Pooja Samagri Kit", "Muhurat & Kundali", "Phera Mantra Guide", "Zero Extra Demand"],
      scales: [
        { kind: "Roka / Sagai / Tilak", name: "Single Vidhi + Muhurat", cap: "90 Mins Crisp Vidhi · Full Checklist Included", pct: 75 },
        { kind: "Sampoorna Vivah", name: "2 Acharyas + Samagri Trunk", cap: "Jaimala to Vidaai · All Mantras + Havan", pct: 98 }
      ],
      highlights: ["Bilingual Hindi + crisp English summary for every phera", "Sealed traditional Pooja Samagri box available on site", "10 days prior family prep checklist sent on WhatsApp", "Matches Kundali/Muhurat timings accurately"],
      facts: [["Base Location", "Tilak Nagar / Bithoor"], ["Experience", "18 Years Vaidik Acharya"], ["Languages", "Sanskrit, Hindi, Clear English"], ["Samagri Kit", "Sealed Box Option Available"], ["Phera Duration", "60–90 Mins (Family Paced)"], ["Reporting", "45 Mins Prior to Muhurat"], ["Lead Time", "7–90 days prior"], ["Travel", "Kanpur Nagar Free"]],
      guarantees: ["Zero Hidden Dakshina", "Punctual Reporting", "Dual-Language Pheras", "Checklist 10 Days Prior", "Low-Smoke Havan"],
      tiers: [
        { tag: "Sagai & Tilak", name: "Shagun Roka / Tilak Vidhi", sub: "2-Hr ceremony at home, banquet or hotel", items: ["1 Senior Acharya + Tilak/Ganesh Pujan", "Printed Gotra & Muhurat Sheet", "Complete Sealed Tilak Samagri Kit"], price: 5100, feat: false },
        { tag: "Sabse Zyada Hit", name: "Sampoorna Vivah Phera", sub: "Complete wedding rituals + bilingual explanations", items: ["2 Vaidik Acharyas for Sacred Synchronized Mantras", "Full Sealed Vivah Samagri Trunk + Brass Kalash", "Havan Samidha, Ghee & Printed 7-Vachan Cards"], price: 15100, feat: true },
        { tag: "Full 2-Day Wedding", name: "2-Day Sanskar Retainer", sub: "Haldi/Matri Pujan + Tilak + Vivah + Vidaai", items: ["Dedicated Lead Acharya across 2 Days", "All Samagri Boxes + Kanyadaan & Havan Kits", "Kundali Muhurat Alignment & Pre-Event Counseling"], price: 21000, feat: false }
      ]
    },
    {
      id: "pt-raghavendra", cat: "pandit", catLabel: "Pandit Ji & Rituals", area: "Kidwai Nagar", areaGroup: "south-kanpur",
      rating: "4.9", bookings: "220+", exp: "15 yrs", minPrice: 3100, maxPrice: 11000, priceText: "₹3,100 – ₹11,000", unit: "per pooja", pricingMode: "event",
      vibeBadge: "Griha Pravesh, Vastu & Katha",
      heroImg: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80",
      events: ["Pooja", "Family", "Corporate"],
      taglineQuote: "“Naye ghar ya office ki pehli pooja — poori samagri, low-smoke havan aur shubh muhurat ke saath!”",
      tagline: "Griha Pravesh, Vastu Shanti, Sundarkand Paath, Corporate Muhurat & Satyanarayan Katha specialist.",
      about: "Apartment society ke fire-alarm guidelines ka poora dhyaan rakhte hue smokeless Havan aur shastrokt Vastu Pujan karwane wale sabse popular Pandit Ji.",
      chips: ["Griha Pravesh + Vastu", "Havan Kund & Samidha", "Office Muhurat Pooja", "Sundarkand Mandali"],
      scales: [
        { kind: "Apartment / Office", name: "1 Pandit + Low-Smoke Havan", cap: "90–120 Mins · Society Fire-Safe Kit", pct: 80 },
        { kind: "Musical Paath", name: "4-Artist Sundarkand Mandali", cap: "3 Hrs · Harmonium, Dholak, Sound System", pct: 92 }
      ],
      highlights: ["Fire-alarm safe smokeless samidha for high-rise apartments", "Morning 6:30 AM – 11:00 AM sunrise slots available", "Carries own copper kalash, engraved havan kund & mat", "Musical Sundarkand Mandali with speakers available"],
      facts: [["Base Location", "Kidwai Nagar, Kanpur"], ["Coverage", "Whole Kanpur + Unnao/Barra"], ["Languages", "Sanskrit & Hindi"], ["Samagri", "100% Kit Brought by Pandit Ji"], ["Apartment Safe", "Yes (Low-Smoke Havan)"], ["Lead Time", "2–21 days prior"], ["Timing", "Sunrise 6 AM onwards"], ["Mode", "Fixed Quote · Zero Extra"]],
      guarantees: ["Low-Smoke Apartment Kit", "Brings Copper Kalash & Kund", "Punctual Morning Slots", "Pre-Pooja Shopping List", "No Surprise Dakshina"],
      tiers: [
        { tag: "Home / Office", name: "Satyanarayan Katha / Office", sub: "90-min auspicious celebration or shop opening", items: ["1 Acharya + Complete Puja Samagri Box", "Ganesh-Lakshmi Pujan + Prashad Sankalp", "Pre-event simple fruit/flower list"], price: 3100, feat: false },
        { tag: "Sabse Zyada Hit", name: "Griha Pravesh + Vastu Havan", sub: "2.5-hr new home welcome + low-smoke havan", items: ["2 Pandits for Synchronized Vastu & Navgrah", "Engraved Havan Kund + Cow Ghee + Samagri", "Dwarpuja, Kalash Sthapana & Toran Vidhi"], price: 6500, feat: true },
        { tag: "Bhakti Evening", name: "Musical Sundarkand Mandali", sub: "3-hr soulful group recitation + aarti", items: ["4 Musicians (Lead Singer, Dholak, Harmonium, Manjira)", "Compact PA Speaker + Printed Sundarkand Copies", "Havan Aarti & Sankalp Included"], price: 11000, feat: false }
      ]
    },
    {
      id: "maheshwari-shastri", cat: "pandit", catLabel: "Pandit Ji & Rituals", area: "Govind Nagar", areaGroup: "south-kanpur",
      rating: "4.9", bookings: "130+", exp: "12 yrs", minPrice: 2500, maxPrice: 8500, priceText: "₹2,500 – ₹8,500", unit: "per sanskar", pricingMode: "event",
      vibeBadge: "Mundan, Namkaran & Godh Bharai",
      heroImg: "https://images.unsplash.com/photo-1621801306185-8c0ccf9c8eb8?auto=format&fit=crop&w=1000&q=80",
      events: ["Pooja", "Family"],
      taglineQuote: "“Chhote baby aur expecting moms ke comfort ka poora khayaal — pyaara, crisp aur peaceful 90-minute sanskar!”",
      tagline: "Gentle, timely 90-minute rituals for Mundan, Namkaran, Annaprashan, Godh Bharai & Shradh.",
      about: "Parivaar ke sabse pyaare palon — Godh Bharai, Namkaran aur Mundan — ko bina bacche ya maa ko thakaye poore vidhi-vidhan aur samagri ke saath sampann karate hain.",
      chips: ["Mundan & Namkaran", "Godh Bharai Vidhi", "Bilingual Mantras", "Havan Kit Included"],
      scales: [
        { kind: "Baby / Mom Functions", name: "Gentle 90-Min Sanskar", cap: "Comfortable Pacing · Home or Banquet", pct: 75 },
        { kind: "Rudrabhishek", name: "2 Acharyas Vedic Anushthan", cap: "Full Samagri + Belpatra/Kalash Setup", pct: 88 }
      ],
      highlights: ["Short gentle pacing specifically kept comfortable for mothers & infants", "Custom baby Nakshatra & Rashi Akshar calculation included", "Can perform rituals at home, Bithoor ghat or banquet hall", "Warm friendly guidance for younger relatives"],
      facts: [["Base Location", "Govind Nagar, Kanpur"], ["Specialty", "Godh Bharai, Mundan, Namkaran"], ["Duration", "60–90 Mins Ideal Pace"], ["Astro Check", "Baby Nakshatra Letter Free"], ["Samagri", "Complete Box Included"], ["Locations", "Home, Banquet or Bithoor Ghat"], ["Lead Time", "2–15 days prior"], ["Payment", "UPI / Cash Post Vidhi"]],
      guarantees: ["Mother & Baby Paced", "Rashi Akshar Guide", "Complete Samagri Box", "Home or Banquet Ready", "Respectful Fixed Fee"],
      tiers: [
        { tag: "Baby / Mom", name: "Godh Bharai / Namkaran", sub: "60–90 mins gentle ritual at home or hall", items: ["1 Acharya + Custom Rashi Akshar Sheet", "Ganesh-Gauri Pujan & Ashirvad", "Complete Pooja Samagri Kit Included"], price: 2500, feat: false },
        { tag: "Sabse Zyada Hit", name: "Mundan Sanskar + Havan", sub: "90 mins at Bithoor Ghat, home or banquet", items: ["1 Senior Acharya + Copper Kalash & Kund", "Mundan Muhurat + Shikha & Havan Vidhi", "Full Samagri & Cow Ghee Kit Included"], price: 4500, feat: true },
        { tag: "Special Pooja", name: "Navgrah / Rudrabhishek", sub: "2.5 hrs · Birthdays, anniversaries & health peace", items: ["2 Vaidik Pandits + Rudrabhishek/Navgrah", "Shringar, Kalash & Full Havan Samagri", "Personalized Family Sankalp"], price: 8500, feat: false }
      ]
    },

    // --- DECORATORS & FLORISTS ---
    {
      id: "genda-phool", cat: "decor", catLabel: "Decor & Florists", area: "Swaroop Nagar", areaGroup: "swaroop-civil",
      rating: "4.9", bookings: "180+", exp: "11 yrs", minPrice: 18000, maxPrice: 250000, priceText: "₹18,000 – ₹2.5L", unit: "per setup", pricingMode: "event",
      vibeBadge: "Marigold Mandap & Floral Stages",
      heroImg: "img/decor.webp",
      events: ["Shaadi", "Haldi", "Anniversary"],
      taglineQuote: "“Asli genda-mogra ki khushboo aur velvet rajwada mandap — jab entry hogi, sabke camera khud upar uthenge!”",
      tagline: "Fresh marigold & mogra garlands, glass-pillar Rajwada mandaps, Haldi jhoolas & floral jaimala stages.",
      about: "Kanpur aur Lucknow flower mandis se direct fresh stock laane wali studio team. Har advance ke baad 3D color-board mockup WhatsApp par bhejkar bilkul waise hi execute karte hain.",
      chips: ["Fresh Marigold & Rose", "Floral Phoolon Ki Chaddar", "Haldi Brass Urli", "LED Jaimala Stage"],
      scales: [
        { kind: "Haldi / Mehndi", name: "Marigold Jhoola + Photo Wall", cap: "Courtyard / Lawn · 50–250 Guests", pct: 72 },
        { kind: "Full Lawn Wedding", name: "Rajwada Mandap + Gate + Dining", cap: "300–1,500 Guests · Full Property Decor", pct: 98 }
      ],
      highlights: ["3D visual moodboard shared within 24 hrs of site visit", "100% fresh marigold, rajnigandha & rose petals — no faded flowers", "Warm fairy-light canopy + brass urlis included", "Spotless next-morning dismantle crew"],
      facts: [["Studio Hub", "Swaroop Nagar, Kanpur"], ["Material", "Fresh Mandis + Velvet/Glass"], ["Build Time", "6–10 hrs prior"], ["Custom Mockup", "Shared in 24 Hrs"], ["Haldi Kit", "Jhoola, Urlis, Props Ready"], ["Team Size", "6–18 Karigars On-Site"], ["Lead Time", "7–45 days prior"], ["Payment", "30% / 50% / 20% Split"]],
      guarantees: ["Fresh Flower Guarantee", "24-Hr 3D Moodboard", "Sturdy Wind Anchoring", "Next-Morning Teardown", "Zero Labour Extras"],
      tiers: [
        { tag: "Haldi / Mehndi", name: "Phoolon Ka Jhoola Setup", sub: "50–200 guests · Courtyard, lawn or terrace", items: ["12-ft Marigold & Mogra Backdrop + Cushion Bench", "Decorated Floral Swing + 2 Brass Urlis + Umbrellas", "25 Yellow/Pink Cushions & Rug Seating"], price: 18000, feat: false },
        { tag: "Sabse Zyada Hit", name: "Banquet Stage & Gate", sub: "150–500 guests · Sagai, reception or anniversary", items: ["20-ft Floral & Acrylic Jaimala Stage + VIP Sofa", "Grand Floral Entrance Arch + Warm Fairy Walkway", "15 Table Floral Centerpieces + Selfie Booth"], price: 55000, feat: true },
        { tag: "Royal Lawn Wedding", name: "Full Rajwada Property", sub: "400–1,500 guests · Entrance, Stage, Mandap & Dining", items: ["4-Pillar Glass/Floral Rajwada Mandap + Chaddar", "28-ft Designer Stage + LED Tunnel Entrance", "Complete Dining Canopy + Lounge Fairy Lighting"], price: 185000, feat: false }
      ]
    },
    {
      id: "pastel-dreams", cat: "decor", catLabel: "Decor & Florists", area: "Kakadeo", areaGroup: "kakadeo-west",
      rating: "4.8", bookings: "260+", exp: "6 yrs", minPrice: 4500, maxPrice: 45000, priceText: "₹4,500 – ₹45,000", unit: "per setup", pricingMode: "event",
      vibeBadge: "Balloon Arches, Neon & Kids Themes",
      heroImg: "https://images.unsplash.com/photo-1694043325785-d841a964257f?auto=format&fit=crop&w=1000&q=80",
      events: ["Birthday", "Kitty", "Family"],
      taglineQuote: "“Pastel chrome balloons, custom Neon name sign aur 3D Jungle/Barbie cutouts — 2 ghante mein poora hall Pinterest jaisa!”",
      tagline: "Organic chrome balloon arches, custom neon signs, 3D kids cutouts & chic kitty table centerpieces.",
      about: "Home surprises, café birthdays aur banquet kids parties ke liye Kanpur ki sabse tez & aesthetic balloon styling studio. Double-stuffed matte-pastel balloons jo late night tak shiny rehte hain.",
      chips: ["Organic Balloon Arch", "Custom Neon Sign", "3D Theme Cutouts", "Cake Pedestal Trio"],
      scales: [
        { kind: "Home / Kitty Surprise", name: "Backdrop Ring + Neon + Cake Pedestal", cap: "20–60 Guests · 90-Min Setup", pct: 70 },
        { kind: "Banquet Theme Party", name: "Multi-Arch Stage + Cutouts + Entrance", cap: "60–250 Guests · Full Hall Decor", pct: 90 }
      ],
      highlights: ["30+ ready kids themes (Jungle, Boss Baby, Barbie, Space, Unicorn)", "Double-stuffed premium pastel & chrome balloons", "Personalized vinyl name board + LED neon script", "Clean home/banquet setup with zero tape wall damage"],
      facts: [["Studio Hub", "Kakadeo, Kanpur"], ["Themes", "30+ Kids & Adult Styles"], ["Setup Time", "90 Mins – 3 Hrs"], ["Balloons", "Matte Pastel & Metallic Chrome"], ["Neon Signs", "Happy Birthday / Bride / Boss"], ["Wall Safe", "Zero Wall Paint Damage"], ["Lead Time", "2–14 days prior"], ["Urgent", "Same-Day Home Surprise Option"]],
      guarantees: ["Zero Wall Tape Damage", "2-Hr Fast Setup", "Custom Name Vinyl", "Clean Pack-Up", "Heavy-Base Pedestals"],
      tiers: [
        { tag: "Home / Kitty", name: "Pinterest Surprise Ring", sub: "20–50 guests · Home living room, café or terrace", items: ["7-ft Gold Ring / Shimmer Panel + Organic Balloons", "Custom LED Neon Sign + 3 Acrylic Cake Pedestals", "Custom Printed Birthday/Kitty Name Board"], price: 4500, feat: false },
        { tag: "Sabse Zyada Hit", name: "Full Theme Hall Stage", sub: "50–150 guests · Banquet 1st birthday or milestone", items: ["14-ft Multi-Panel Theme Backdrop + 3D Cutouts", "Entrance Balloon Arch + Welcome Easel", "10 Table Centerpieces + Ceiling Helium Clusters"], price: 14500, feat: true },
        { tag: "Grand Carnival", name: "Mega Pastel Wonderland", sub: "150–300 guests · Full banquet hall transformation", items: ["20-ft Fairyland / Carnival Stage + LED Marquee Letters", "Interactive 3D Selfie Zone + Cloud Ceiling Balloons", "Themed Photo Frames + Kids Activity Table Styling"], price: 45000, feat: false }
      ]
    },
    {
      id: "rangrez-stage", cat: "decor", catLabel: "Decor & Florists", area: "Shyam Nagar", areaGroup: "south-kanpur",
      rating: "4.8", bookings: "105+", exp: "9 yrs", minPrice: 22000, maxPrice: 180000, priceText: "₹22,000 – ₹1.8L", unit: "per setup", pricingMode: "event",
      vibeBadge: "Corporate Truss, LED & Sufi Lounge",
      heroImg: "https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=1000&q=80",
      events: ["Corporate", "Shaadi", "Sangeet"],
      taglineQuote: "“Crisp corporate press walls, starlight dance floors aur Sufi diwan lounges — bina ek bhi dikhti hui taar ke!”",
      tagline: "Sleek aluminum truss stages, starlight dance floors, press walls & VIP Sufi lounges.",
      about: "Hotels aur corporate offsites ke strict fire-safety aur trussing norms par khari utarne wali engineering-first decor team. Sangeet shimmer walls aur dealer-meet branding dono smoothly handle karti hai.",
      chips: ["Box Truss & P3 LED", "Fairy-Light Canopy", "Step-&-Repeat Press Wall", "Sufi Floor Cushion Lounge"],
      scales: [
        { kind: "Corporate Branding", name: "Press Wall + Podium + Red Carpet", cap: "60–300 Delegates · Hotel Hall", pct: 76 },
        { kind: "Gala / Sangeet", name: "Shimmer Truss + Starlight Floor", cap: "200–800 Guests · Full Stage Rig", pct: 94 }
      ],
      highlights: ["Black powder-coated aluminum box truss with load certification", "Seamless flex/fabric step-and-repeat branding walls", "Fire-retardant velvet drapes for indoor AC hotels", "Full GST corporate invoicing supported"],
      facts: [["Warehouse", "Shyam Nagar, Kanpur"], ["Trussing", "Certified Aluminum Box Truss"], ["Lead Time", "5–30 days prior"], ["Invoicing", "18% GST Compliant Invoice"], ["Stage Sizes", "16×12 ft up to 40×20 ft"], ["Hotel Safe", "Fire-Retardant Fabric"], ["Team Size", "8–15 Riggers & Designers"], ["Turnaround", "Overnight Build Available"]],
      guarantees: ["Certified Truss Safety", "Wrinkle-Free Flex/Fabric", "Corporate GST Invoice", "Zero Exposed Wiring", "Hotel Compliance Checked"],
      tiers: [
        { tag: "Corporate Meet", name: "Brand Stage & Press Wall", sub: "50–250 delegates · Dealer meet, launch or seminar", items: ["16×10 ft Branded Press Wall + Red Carpet Walkway", "Branded Acrylic Podium + 2 Velvet VIP Armchairs", "Stage Wash Lighting + Registration Desk Branding"], price: 22000, feat: false },
        { tag: "Sabse Zyada Hit", name: "Sangeet Shimmer Arena", sub: "150–450 guests · High-glam sangeet or awards night", items: ["24-ft Shimmer Sequin Stage + Box Truss Lighting", "Starlight Glossy Dance Floor + Walk-of-Fame Tunnel", "12 Cocktail High-Tables with LED Glow"], price: 68000, feat: true },
        { tag: "Gala & Cabana", name: "Mega Sufi Gala Experience", sub: "300–800 guests · Full lawn/hall corporate gala", items: ["32-ft Concert Truss + Side Screen Wing Frames", "8 Luxury Gazebo Cabana Lounges + Diwan Floor", "Full Lawn Fairy-Light Canopy + VIP Dining Zone"], price: 180000, feat: false }
      ]
    },

    // --- PHOTO & REELS CREW ---
    {
      id: "lenswala-kanpur", cat: "photo", catLabel: "Photo & Reels Crew", area: "Civil Lines", areaGroup: "swaroop-civil",
      rating: "4.9", bookings: "155+", exp: "8 yrs", minPrice: 18000, maxPrice: 140000, priceText: "₹18,000 – ₹1.4L", unit: "per event", pricingMode: "event",
      vibeBadge: "Sony 4K Cinema · Drone · Next-Day Reels",
      heroImg: "img/photo.webp",
      events: ["Shaadi", "Anniversary", "Corporate"],
      taglineQuote: "“Jaimala ki raat khatam hote hi subah 9 baje tak 2 viral Instagram Reels phone mein ready — warna shoot hi kya!”",
      tagline: "Sony Alpha A7S III cinema team, DJI Mavic 3 drone shots & viral same-day edit reels.",
      about: "Civil Lines ka modern visual studio jo heavy traditional posing ke bajaye natural smiles, sparkler entries aur crisp cinematic wedding films banata hai.",
      chips: ["Sony 4K Cinema", "DJI Aerial Drone", "24-Hr Teaser Reel", "Same-Day Cloud Link"],
      scales: [
        { kind: "Evening Unit", name: "Candid + Gimbal Video + Reels", cap: "1–2 Creators · Birthday / Sagai / Gala", pct: 70 },
        { kind: "Full Shaadi Crew", name: "5-Member Cinema & Drone Unit", cap: "Candid, Traditional, Drone, Cinema, Reels", pct: 96 }
      ],
      highlights: ["Dual card mirror recording on Sony A7 IV / A7S III — zero data loss", "Next-morning 2 edited Instagram Reels guaranteed", "72-hour raw cloud gallery link for entire family", "Pre-wedding & Bithoor sunrise couple shoots available"],
      facts: [["Studio", "Civil Lines, Kanpur"], ["Cameras", "Sony A7S III, A7 IV, DJI Mavic 3"], ["Reels Delivery", "Within 24 Hours"], ["Full Movie", "Within 21 Days"], ["Album", "Italian Leather Velvet Box"], ["Data Safety", "90-Day Cloud Backup"], ["Team Attire", "All-Black Crew Polos"], ["Lead Time", "7–60 days prior"]],
      guarantees: ["Dual-Slot Data Safety", "24-Hr Instagram Reels", "72-Hr Cloud Gallery", "Zero Extra Kanpur Travel", "Fixed Edit Deadline"],
      tiers: [
        { tag: "Single Event", name: "Candid + Reel Creator", sub: "Anniversary, engagement or intimate bash (5 hrs)", items: ["1 Senior Candid Photographer + 1 iPhone Reel Creator", "200+ Color-Graded High-Res Stills", "2 Trending Edited Reels in 24 Hours"], price: 18000, feat: false },
        { tag: "Sabse Zyada Hit", name: "Wedding Day Cinema + Drone", sub: "Full main wedding day coverage (up to 10 hrs)", items: ["Candid + Traditional Photographer + 4K Gimbal Film", "DJI Drone Shots + Same-Day Highlight Reel", "4-Min Cinema Trailer + 40-Sheet Velvet Album"], price: 65000, feat: true },
        { tag: "All-Functions VIP", name: "3-Function Story + Pre-Wed", sub: "Haldi/Mehndi + Sangeet + Shaadi + Pre-Wedding", items: ["5-Person Full Crew Across 3 Functions + Drone", "Free Bithoor/Kanpur Pre-Wedding Couple Shoot", "60-Sheet Luxury Album + Cloud Gallery + 5 Reels"], price: 140000, feat: false }
      ]
    },
    {
      id: "chitrakatha-reels", cat: "photo", catLabel: "Photo & Reels Crew", area: "Swaroop Nagar", areaGroup: "swaroop-civil",
      rating: "4.9", bookings: "195+", exp: "5 yrs", minPrice: 7500, maxPrice: 32000, priceText: "₹7,500 – ₹32,000", unit: "per party", pricingMode: "event",
      vibeBadge: "360° Spin Booth · Polaroids · Reels",
      heroImg: "https://images.unsplash.com/photo-1767114915989-c6ab3c8fc42e?auto=format&fit=crop&w=1000&q=80",
      events: ["Birthday", "Kitty", "Corporate", "Sangeet"],
      taglineQuote: "“Har mehmaan ko apni Polaroid photo fridge-magnet souvenir ke roop mein — party khatam, yaadein permanent!”",
      tagline: "Instant fridge-magnet Polaroids, 360° slo-mo video booth & live iPhone reels maker for fun parties.",
      about: "Kitty parties, birthdays aur sangeet nights mein sabse badi attraction — 360° camera platform + custom PartyBala monogram wali instant Polaroid prints jo log haathon-haath ghar le jate hain.",
      chips: ["360° Slo-Mo Platform", "Instant Polaroid Prints", "Dedicated iPhone Reel Maker", "Party Props Trunk"],
      scales: [
        { kind: "Party Reels", name: "iPhone 15 Pro + Candid Shots", cap: "3–4 Hrs Coverage · Instant Transfers", pct: 74 },
        { kind: "Full Booth Experience", name: "360° Platform + Polaroid Wall", cap: "Unlimited Prints & QR Downloads (4 Hrs)", pct: 92 }
      ],
      highlights: ["360° platform fits 4 guests together with studio ring lights", "Custom host name & date printed at bottom of every Polaroid", "Fun trunk of funny Hinglish speech bubbles, glasses & hats", "Instant AirDrop / WhatsApp QR scan at booth"],
      facts: [["Studio", "Swaroop Nagar, Kanpur"], ["Booth Space", "8×8 ft Flat Spot Needed"], ["Print Speed", "15 Seconds per Polaroid"], ["Sharing", "Instant WhatsApp / QR Scan"], ["Reels Delivery", "Same Night / Next Morning"], ["Crew Included", "2 Friendly Booth Operators"], ["Power Needed", "1 Standard 16A Point"], ["Lead Time", "3–20 days prior"]],
      guarantees: ["Unlimited Booth Spins", "Custom Frame Branding", "Props Trunk Included", "Instant Digital Copies", "Clean Glossy Prints"],
      tiers: [
        { tag: "Reels Special", name: "Vertical Reels + Candid", sub: "4 hrs · Birthday, kitty or mehndi brunch", items: ["1 Dedicated iPhone Reel Creator + 1 Candid Photographer", "150 Edited Photos via Cloud Link", "3 Edited Trending Reels Delivered Next Morning"], price: 7500, feat: false },
        { tag: "Sabse Zyada Hit", name: "360° Slo-Mo Spin Booth", sub: "4 hrs unlimited spins · Sangeet, gala or birthday", items: ["Motorized 360° Studio Platform + LED Stanchions", "Custom Overlay Song & Logo Frame on Every Video", "Fun Props Trunk + Instant QR Video Download"], price: 16000, feat: true },
        { tag: "Full Souvenir Wall", name: "360° + Unlimited Polaroids", sub: "5 hrs · Complete memory corner + photographer", items: ["360° Spin Booth + Instant Polaroid Print Counter", "Custom Monogram Fridge-Magnet Frames (Up to 200)", "Candid Photographer + 3 Party Reels Included"], price: 32000, feat: false }
      ]
    },
    {
      id: "shagun-heritage", cat: "photo", catLabel: "Photo & Reels Crew", area: "Birhana Road", areaGroup: "swaroop-civil",
      rating: "4.8", bookings: "280+", exp: "19 yrs", minPrice: 25000, maxPrice: 110000, priceText: "₹25,000 – ₹1.1L", unit: "per package", pricingMode: "event",
      vibeBadge: "Traditional + Candid + Live Stream",
      heroImg: "https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&w=1000&q=80",
      events: ["Shaadi", "Family", "Pooja"],
      taglineQuote: "“Chacha-Mami se lekar Dadi-Nani tak — parivaar ke har rishtedaar ka ek bhi group portrait miss nahi hoga!”",
      tagline: "Balanced traditional + candid coverage, 2-TV LED live mixing, velvet albums & private YouTube stream.",
      about: "Bade parivaron aur joint families ki pehli pasand — jahan traditional group portraits, vichaar aur pooja ke saath modern candid shots aur foreign relatives ke liye private HD YouTube livestream bhi chalta hai.",
      chips: ["Traditional + Candid", "HD Live YouTube Link", "60-Sheet Velvet Album", "LED Mixing Screen"],
      scales: [
        { kind: "Family Event", name: "Traditional Photo + Full Video", cap: "100% Relatives Covered · Album Included", pct: 78 },
        { kind: "Big Fat Shaadi", name: "Dual Team + 2 LED TVs + Live", cap: "Live Crane/Gimbal + Unlisted YouTube", pct: 95 }
      ],
      highlights: ["Dedicated family-list coordinator so no elders' photo is missed", "Includes 2 plasma/LED screens on lawn for live jaimala feed", "Unlisted private YouTube livestream for NRI family", "Long-lasting embossed Karizma velvet photo books"],
      facts: [["Studio", "Birhana Road, Kanpur"], ["Legacy", "19 Years Family Studios"], ["Live Screens", "Two 55-inch LED TVs Option"], ["Livestream", "Private Unlisted HD YouTube"], ["Album Sheets", "40–80 Heavy Laminated"], ["Lead Time", "7–60 days prior"], ["Staff Dress", "Formal Kurta / Blazers"], ["Backup", "Full Redundant Lights & Drives"]],
      guarantees: ["Zero Missed Family Portraits", "Live LED Jaimala Screens", "Private NRI Livestream", "On-Time Album Delivery", "Full 2-Yr Drive Archive"],
      tiers: [
        { tag: "Family Pooja / Sagai", name: "Traditional + Candid Day", sub: "8 hrs · Anniversary, mundan or engagement", items: ["1 Traditional Photographer + 1 HD Videographer", "Complete Function Documentary Edit (USB Drive)", "35-Sheet Embossed Classic Album"], price: 25000, feat: false },
        { tag: "Sabse Zyada Hit", name: "Shaadi Dual + 2 LED TVs", sub: "12 hrs · Full wedding + live jaimala screening", items: ["Candid + Traditional Photo + Dual Video Mixing", "Two 55-inch LED TVs on Stage Sides", "60-Sheet Velvet Karizma Album + Mini Parent Book"], price: 58000, feat: true },
        { tag: "Grand NRI Stream", name: "All-Functions Heritage Pack", sub: "Haldi/Sangeet/Shaadi + Live YouTube Broadcast", items: ["Full 4-Member Crew Across 3 Functions + Drone", "Private HD YouTube Livestream with Audio Feed", "80-Sheet Royal Album Box + Cinema Highlight"], price: 110000, feat: false }
      ]
    },

    // --- MEHENDI & BRIDAL MUA ---
    {
      id: "rukhsar-mehendi", cat: "makeup", catLabel: "Mehendi & Bridal MUA", area: "Naveen Market", areaGroup: "swaroop-civil",
      rating: "4.9", bookings: "230+", exp: "12 yrs", minPrice: 3500, maxPrice: 25000, priceText: "₹3,500 – ₹25,000", unit: "per booking", pricingMode: "event",
      vibeBadge: "Organic Sojat Bridal Henna",
      heroImg: "img/makeup.webp",
      events: ["Shaadi", "Haldi", "Kitty", "Family"],
      taglineQuote: "“100% pure Rajasthani Sojat patti, zero chemical black dye — gehra lal-maroon rang jo vidai tak chamke!”",
      tagline: "Deep-stain chemical-free Sojat henna for brides, couple portraits & fast 6-artist guest squads.",
      about: "Naveen Market ki mashhoor Mehendi crew jo subah taazi mehendi gholti hai. Bridal dulha-dulhan portraits, Baraat motifs aur Ladies Kitty/Godh Bharai ke liye fast strip artists bhejti hai.",
      chips: ["100% Organic Sojat", "Bride & Groom Portraits", "4–8 Sider Artists", "Dark Stain Guarantee"],
      scales: [
        { kind: "Kitty / Godh Bharai", name: "2 Speed Artists (18–20 Hands)", cap: "3 Hrs Session · Trendy Strip Designs", pct: 75 },
        { kind: "Bridal & Guest Squad", name: "Lead Bridal + 6 Sider Artists", cap: "Up to 80 Guests + Detailed Bridal Hands", pct: 95 }
      ],
      highlights: ["Freshly hand-mixed Sojat henna with pure Nilgiri & Clove oil", "Zero PPD black dye or harsh chemical skin burns", "Special Dulha-Dulhan portrait & Baraat motifs on bridal palms", "Lemon-sugar sealant & after-care balm applied before leaving"],
      facts: [["Studio", "Naveen Market, Kanpur"], ["Henna Origin", "Organic Sojat, Rajasthan"], ["Chemical Free", "100% Zero Black Dye"], ["Bridal Time", "3.5–4.5 Hrs Detailed"], ["Sider Speed", "8–10 Hands / Hr per Artist"], ["After-Care", "Lemon Sealant Included"], ["Lead Time", "5–45 days prior"], ["Home Visit", "All Kanpur Available"]],
      guarantees: ["100% Natural Stain", "Skin-Safe Cones Only", "Punctual Lady Artists", "Bridal After-Care Balm", "Matching Pair Designs"],
      tiers: [
        { tag: "Kitty & Godh Bharai", name: "Lady Guests 2-Artist Pack", sub: "3 hrs · Up to 18 hands (wrist/mid-arm strips)", items: ["2 Experienced Lady Mehendi Artists", "Trendy Mandala, Arabic & Bel Strip Catalog", "Organic Sojat Fresh Cones + Sealant"], price: 3500, feat: false },
        { tag: "Sabse Zyada Hit", name: "Bridal Royal + 2 Siders", sub: "Bride elbow-to-knee + Mother & Sister hands", items: ["Lead Bridal Artist (Portrait / Dulha-Dulhan Art)", "2 Fast Sider Artists for Close Family (3 hrs)", "Organic After-Care Clove Oil Kit"], price: 11000, feat: true },
        { tag: "Mehndi Carnival", name: "Bridal + 6-Artist Guest Squad", sub: "100+ guests mehndi function full coverage", items: ["Lead Bridal Artist (Full Royal Bridal Design)", "6 Speed Lady Artists for 4 Hours Continuous", "Free Floral Haath-Phool Mehendi Props for Photos"], price: 25000, feat: false }
      ]
    },
    {
      id: "glambyneha", cat: "makeup", catLabel: "Mehendi & Bridal MUA", area: "Swaroop Nagar", areaGroup: "swaroop-civil",
      rating: "4.9", bookings: "140+", exp: "7 yrs", minPrice: 12000, maxPrice: 38000, priceText: "₹12,000 – ₹38,000", unit: "per look", pricingMode: "event",
      vibeBadge: "MAC · NARS · Temptu Airbrush MUA",
      heroImg: "https://images.unsplash.com/photo-1640953146604-2596432ee1eb?auto=format&fit=crop&w=1000&q=80",
      events: ["Shaadi", "Sagai", "Anniversary"],
      taglineQuote: "“Flash photos mein zero white-cast aur 14 ghante tak paseena-proof glow — aapke venue room mein aakar!”",
      tagline: "Sweat-proof MAC, NARS, Huda Beauty & Temptu Airbrush bridal & sangeet glam directly at your venue.",
      about: "Heavy cakey layer nahi — natural skin-like HD aur Airbrush finish jo camera flash aur Kanpur ki garmi dono mein 14 ghante intact rehta hai. Hair stylist aur lehenga-dupatta draper team saath aati hai.",
      chips: ["MAC / NARS / Temptu", "Hairstyle & Dupatta Set", "Venue-Room On-Site", "Touch-Up Kit"],
      scales: [
        { kind: "Engagement / Sangeet", name: "1 Lead MUA + Hair Stylist", cap: "2.5 Hrs Look · Lashes & Draping Included", pct: 78 },
        { kind: "Bridal Royal Crew", name: "Airbrush MUA + Hair + 2 Sider Artists", cap: "Bride + 2 Family Looks Ready Together", pct: 95 }
      ],
      highlights: ["100% genuine MAC, NARS, Estée Lauder, Huda & Temptu products", "Includes Mink eyelashes, colored lenses & custom hair bun", "Dedicated double-dupatta & jewellery pinning included", "Complimentary mini bridal touch-up pouch included"],
      facts: [["Studio", "Swaroop Nagar, Kanpur"], ["Products", "MAC, NARS, Temptu, Bobbi Brown"], ["On-Venue", "Hotel/Lawn Bridal Room"], ["Ready Time", "2.5–3 Hrs per Bride"], ["Draping", "Double Dupatta & Passa Set"], ["Touch-Up Kit", "Complimentary Mini Kit"], ["Trial", "Available on Appointment"], ["Lead Time", "10–60 days prior"]],
      guarantees: ["Genuine Luxury Brands", "Zero Flash White-Cast", "Draping & Pinning Included", "Clean Sanitized Brushes", "Free Touch-Up Kit"],
      tiers: [
        { tag: "Sagai / Cocktail", name: "Signature Party & Sangeet HD", sub: "2-hr soft-glam HD makeover + hair styling", items: ["Luxury HD Base (MAC / NARS) + Soft Smokey/Glitter Eyes", "Hair Extensions Setup + Mink Eyelashes", "Outfit Pinning & Jewels Placement"], price: 12000, feat: false },
        { tag: "Sabse Zyada Hit", name: "Royal Bridal HD Makeover", sub: "3-hr complete dulhan transformation at venue", items: ["Sweat-Proof HD Bridal Skin Prep & Longwear Finish", "Traditional / Modern Bun + Fresh Flowers Setting", "Double Dupatta Lehenga Draping + Touch-Up Pouch"], price: 24000, feat: true },
        { tag: "Airbrush Luxe", name: "Temptu Airbrush + 2 Family", sub: "Ultra-hd waterproof airbrush + Mother & Sister glam", items: ["Temptu Pro Silicone Airbrush Bridal Makeup", "Plus 2 Senior-Artist HD Looks (Mother / Sister)", "Pre-Event Skin Checklist + Dedicated Vanity Ring Light"], price: 38000, feat: false }
      ]
    },
    {
      id: "kanpur-shringaar", cat: "makeup", catLabel: "Mehendi & Bridal MUA", area: "Kidwai Nagar", areaGroup: "south-kanpur",
      rating: "4.8", bookings: "120+", exp: "5 yrs", minPrice: 1800, maxPrice: 18000, priceText: "₹1,800 / person", unit: "group / pop-up", pricingMode: "plate",
      vibeBadge: "Kitty Nail-Art · Gajra Bar · Siders",
      heroImg: "https://images.unsplash.com/photo-1641996250159-9d2bbfb483fa?auto=format&fit=crop&w=1000&q=80",
      events: ["Kitty", "Birthday", "Shaadi"],
      taglineQuote: "“Ladies Kitty aur Mehndi afternoon ka sabse cute corner — live nail paint, floral gajras aur quick party curls!”",
      tagline: "On-site Nail Art Corner, Mogra Gajra & Bangle Bar + fast parallel group makeup for wedding siders.",
      about: "Shaadi mein saari behno/buas ka makeup ek saath karwana ho ya Kitty party mein ek interactive pampering stall lagwana ho — Kanpur Shringaar sabse fast aur budget-friendly lady team hai.",
      chips: ["Live Nail Art Station", "Fresh Mogra Gajras", "Saree Pinning Crew", "Group Discounts"],
      scales: [
        { kind: "Wedding Siders", name: "Parallel 4-Artist Group Team", cap: "10–40 Ladies Ready in 2.5 Hours", pct: 80 },
        { kind: "Kitty Pop-Up", name: "Nail Art + Hair Braid + Gajra", cap: "3-Hr Interactive Lady Station", pct: 90 }
      ],
      highlights: ["Live gel/glitter nail art & bindi corner at kitty/mehndi", "Fresh mogra & rose floral gajras + bangle bar option", "Super quick 45-min crisp saree draping & blowout team", "Special group pricing for 10+ wedding guests"],
      facts: [["Base Hub", "Kidwai Nagar, Kanpur"], ["Min Siders", "5 Ladies for ₹1,800 rate"], ["Pop-Up", "3 Hrs Kitty / Mehndi Station"], ["Add-Ons", "Fresh Gajras & Lac Bangles"], ["Speed", "45 Mins per Sider Look"], ["Travel", "Kanpur Citywide Home Visit"], ["Lead Time", "3–20 days prior"], ["Staff", "100% Female Artists"]],
      guarantees: ["100% Lady Artist Team", "Fast Parallel Readiness", "Skin-Safe Products", "Fresh Flowers for Gajra", "Zero Late Delays"],
      tiers: [
        { tag: "Siders Per-Head", name: "Group Sider Party Glam", sub: "Min 5 ladies · Parallel hair + saree + party makeup", items: ["HD Party Makeup + Lashes (Maybelline/MAC Mix)", "Open Curls / Neat Bun + Safety Saree Draping", "Quick 45-min turnaround per guest"], price: 1800, feat: false },
        { tag: "Sabse Zyada Hit", name: "Kitty Pamper & Nail Station", sub: "Fixed Pop-Up · 3 hrs live station for 25–40 ladies", items: ["2 Nail Artists (Press-Ons + Glitter Gel Art)", "1 Braid & Beach-Waves Quick Hair Stylist", "Mirrored Vanity Setup + Decorative Neon Sign"], price: 9500, feat: true },
        { tag: "Mehndi Favour Stall", name: "Gajra, Bangle & Glam Bazaar", sub: "Fixed Pop-Up · Interactive stall for 50–100 ladies", items: ["Fresh Mogra & Rose Wrist Gajra Counter (60 pcs)", "Colorful Rajasthani Lac Bangles & Bindi Bar", "1 Instant Eye-Glam & Hair Touch-Up Artist"], price: 18000, feat: false }
      ]
    },

    // --- BAND, DHOL & BARAAT ---
    {
      id: "royal-nawab-band", cat: "band", catLabel: "Band, Dhol & Baraat", area: "Mall Road", areaGroup: "swaroop-civil",
      rating: "4.9", bookings: "210+", exp: "25 yrs", minPrice: 18000, maxPrice: 65000, priceText: "₹18,000 – ₹65,000", unit: "per baraat", pricingMode: "event",
      vibeBadge: "21-Piece Band · Baggi · LED Chhatri",
      heroImg: "img/band.webp",
      events: ["Shaadi"],
      taglineQuote: "“Safed 4-ghode wali Victoria Baggi, chamakte shahi uniform aur dhol-tasha ki dhamak — poori road dekhti reh jaye!”",
      tagline: "Uniformed 21-piece brass band, decorated white mare/ghodi, 4-horse Victoria baggi & 12 LED chhatri lights.",
      about: "Mall Road par 25 saal se shaan se baraat nikalne wali heritage band team. Clean pressed royal crimson-gold sherwani uniforms, groomed horses aur punctuality unki sabse badi pehchan hai.",
      chips: ["21 Uniformed Musicians", "Victoria Buggi / Ghodi", "12 LED Chhatri Lights", "DJ Rath Option"],
      scales: [
        { kind: "Classic Baraat", name: "11-Piece Band + Decorated Ghodi", cap: "4 Chhatri Lights + Tasha + Brass", pct: 70 },
        { kind: "Maharaja Procession", name: "21-Piece + 4-Horse Baggi + DJ Rath", cap: "16 Lights + Cold Pyro + Vintage Open Look", pct: 98 }
      ],
      highlights: ["Pressed royal crimson & gold uniforms worn by every artist", "Healthy, well-groomed white ghodi & 4-horse Victoria carriage", "12 illuminated floral LED chhatris + road generator", "Option to attach DJ Rath for high-volume baraat hits"],
      facts: [["Office", "Mall Road, Kanpur"], ["Legacy", "25 Years Trusted Band"], ["Uniform", "Royal Crimson-Gold Sherwani"], ["Duration", "2 Hrs / 1.5 km Standard"], ["Animals", "Well-Fed Healthy Mares"], ["Lights", "Silent LED Chhatri Umbrellas"], ["Lead Time", "10–90 days prior"], ["Punctual", "Reports 30 Mins Early"]],
      guarantees: ["Pressed Clean Uniforms", "Well-Cared Horses", "Backup Generator Lights", "Punctual Ghurchari", "Zero Tipping Harassment"],
      tiers: [
        { tag: "Compact Baraat", name: "11-Piece Classic + Ghodi", sub: "Clean residential or close-venue ghurchari", items: ["11 Uniformed Brass Musicians + Bandmaster", "Decorated White Mare (Ghodi) with Red Chhatar", "4 LED Umbrella Lights + Tasha Drum"], price: 18000, feat: false },
        { tag: "Sabse Zyada Hit", name: "21-Piece Royal + Baggi", sub: "Grand Kanpur road baraat procession", items: ["21-Piece Full Brass Ensemble + Dhol/Tasha", "2-Horse Decorated Victoria Baggi + Ghodi", "10 Floral LED Chhatri Lights + Road Pyro"], price: 38000, feat: true },
        { tag: "Maharaja VIP", name: "Baraat + DJ Rath + Vintage Look", sub: "Showstopper procession with full light & road DJ", items: ["25-Piece Royal Band + 4-Horse Maharaja Baggi", "Moving LED DJ Rath on Wheels + Sound System", "16 LED Chhatris + 12 Cold Pyro + Color Smoke"], price: 65000, feat: false }
      ]
    },
    {
      id: "punjabi-dhol-bros", cat: "band", catLabel: "Band, Dhol & Baraat", area: "Govind Nagar", areaGroup: "south-kanpur",
      rating: "4.9", bookings: "340+", exp: "10 yrs", minPrice: 5500, maxPrice: 18000, priceText: "₹5,500 – ₹18,000", unit: "per squad", pricingMode: "event",
      vibeBadge: "Live Dholis · Nagada · Entries",
      heroImg: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
      events: ["Shaadi", "Kitty", "Birthday", "Corporate"],
      taglineQuote: "“Bina mike, bina speaker — sirf 4 Punjabi dholiyon ki thaap se poora hall naach uthega!”",
      tagline: "High-energy turbaned Punjabi dhol players & Rajasthani nagada for Baraat, Bride entry & Lohri/Kitty beats.",
      about: "Baraat ho, Dulhan ki royal entry, ya Kitty/Lohri evening — yeh young Punjabi dholis DJ music ke beat-to-beat match karke aisa josh bhar dete hain ki har mehmaan step karne lagta hai.",
      chips: ["Turbaned Dhol Players", "Bride Entry Beats", "Rajasthani Nagada", "Zero Lip-Sync Pure Live"],
      scales: [
        { kind: "Welcome / Kitty / Entry", name: "2 Powerhouse Turbaned Dholis", cap: "2.5 Hrs · Perfect for Entry & Dance Floor", pct: 75 },
        { kind: "Grand Baraat", name: "6 Dholis + Twin Nagada Gate", cap: "Baraat + Varmala + Dance Floor Jam", pct: 95 }
      ],
      highlights: ["Vibrant matching kurta-dhoti & colorful Punjabi pagdis", "Coordinates live beat-to-beat directly with DJ console", "Special choreographed rhythm for Bride & Couple Entry", "No intoxication / professional disciplined squad"],
      facts: [["Base Hub", "Govind Nagar, Kanpur"], ["Squad Size", "2 to 8 Live Players"], ["Dress Code", "Traditional Kurta & Turban"], ["Duration", "2–3.5 Hrs per Function"], ["DJ Sync", "Yes — Live Tempo Match"], ["Special", "Twin Royal Gate Nagadas"], ["Lead Time", "2–30 days prior"], ["Available", "Day & Night Events"]],
      guarantees: ["Disciplined Sober Crew", "Synchronized Turban Dress", "Live DJ Tempo Match", "Ear-Friendly Hall Acoustic", "Zero Extra Baksheesh Rule"],
      tiers: [
        { tag: "Kitty / Entry", name: "2-Dholi High-Josh Duo", sub: "2.5 hrs · Couple entry, kitty dance or welcome", items: ["2 Turbaned Punjabi Dhol Players", "Synchronized Bride/Birthday VIP Entry Beats", "45-min live DJ Floor Jam"], price: 5500, feat: false },
        { tag: "Sabse Zyada Hit", name: "4-Dholi Baraat & Sangeet", sub: "3 hrs · Full baraat energy + sangeet floor", items: ["4 Matching Pagdi Punjabi Dhol Players", "Baraat Arrival + Varmala + Dance Floor Sync", "Interactive Bhangra Circle Beats"], price: 10500, feat: true },
        { tag: "Royal Welcome", name: "6 Dholis + Twin Nagada", sub: "4 hrs · Main gate Nagada + massive baraat dhol", items: ["Twin Decorated Royal Nagadas at Lawn Entrance", "6 Powerhouse Dholis for Baraat & Phoolon Chaddar", "Coordinated Cold Pyro Beat Cues"], price: 18000, feat: false }
      ]
    },
    {
      id: "shehnai-folk", cat: "band", catLabel: "Band, Dhol & Baraat", area: "Tilak Nagar", areaGroup: "swaroop-civil",
      rating: "4.8", bookings: "85+", exp: "14 yrs", minPrice: 9000, maxPrice: 28000, priceText: "₹9,000 – ₹28,000", unit: "per function", pricingMode: "event",
      vibeBadge: "Shehnai · Dholak Geet · Folk",
      heroImg: "https://images.unsplash.com/photo-1621801306185-8c0ccf9c8eb8?auto=format&fit=crop&w=1000&q=80",
      events: ["Shaadi", "Family", "Pooja"],
      taglineQuote: "“Gate par Banarasi Shehnai ki meethi dhun aur Mayra-Haldi par Banna-Banni dholak geet — dil chhoo lene wala desi rang!”",
      tagline: "Soulful Banarasi Shehnai welcome, Ladies Sangeet Dholak geet singers & Rajasthani puppet/bioscope corners.",
      about: "Shaadi aur Griha Pravesh mein shubh mangal-dhwani aur parivarik paramparaon ko zinda rakhne wala samuh. Dadi-Nani se lekar modern mehmaanon tak sabko apnaapan mehsoos hota hai.",
      chips: ["Live Shehnai Quartet", "Ladies Sangeet Dholak", "Puppet / Kathputli", "Bioscope Corner"],
      scales: [
        { kind: "Gate Welcome", name: "Twin Shehnai + Duggi Artists", cap: "3 Hrs · Daytime Haldi, Pooja & Varmala", pct: 72 },
        { kind: "Heritage Mela", name: "Shehnai + Dholak + Kathputli", cap: "Full Cultural Daytime Experience", pct: 90 }
      ],
      highlights: ["Authentic classical ragas & Bollywood mangal tunes on Shehnai", "Experienced lady Dholak folk singers for Haldi/Mayra/Mehendi", "Rajasthani Kathputli puppet show & Bioscope corner", "Zero loud speakers needed — naturally soothing tone"],
      facts: [["Base Hub", "Tilak Nagar, Kanpur"], ["Artists", "Shehnai, Dholak Singers, Folk"], ["Instruments", "Banarasi Shehnai, Duggi, Dholak"], ["Duration", "3–4 Hrs Afternoon/Evening"], ["Best For", "Haldi, Mayra, Pooja, Reception"], ["Dress Code", "Traditional Kurta / Saree"], ["Lead Time", "5–30 days prior"], ["Volume", "Peaceful, Elder-Friendly"]],
      guarantees: ["Authentic Classical Ragas", "Polite Traditional Attire", "Zero Loud Amplification", "Own Carpet Matting", "Cultural Props Ready"],
      tiers: [
        { tag: "Gate Welcome", name: "Twin Shehnai Mangal Quartet", sub: "3 hrs · Graceful welcome for guests & varmala", items: ["2 Shehnai Players + 1 Duggi/Tabla Accompaniment", "Pure Instrumental Mangal & Classic Hindi Tunes", "Traditional Ethnic Attire & Seating Carpet"], price: 9000, feat: false },
        { tag: "Sabse Zyada Hit", name: "Dholak Geet & Folk Trio", sub: "3.5 hrs · Haldi, Mehndi & Ladies Sangeet", items: ["2 Lady Folk Singers + Master Dholak Player", "Traditional Awadhi Banna-Banni, Suhag & Haldi Songs", "Printed Lyrics Sheets so All Relatives Join In"], price: 16500, feat: true },
        { tag: "Heritage Carnival", name: "Shehnai + Puppet + Bioscope", sub: "4 hrs · Full Rajasthani-Awadhi daytime mela vibe", items: ["Twin Shehnai Gate Welcome", "Decorated Kathputli Puppet Theatre (Kids & Elders)", "Retro Bioscope Box & Matka Folk Activity"], price: 28000, feat: false }
      ]
    },

    // --- TENT, ANCHORS & ENTERTAINMENT ---
    {
      id: "anchor-kabir", cat: "entertainment", catLabel: "Tent, Anchors & Fun", area: "Civil Lines", areaGroup: "swaroop-civil",
      rating: "4.9", bookings: "175+", exp: "8 yrs", minPrice: 7500, maxPrice: 30000, priceText: "₹7,500 – ₹30,000", unit: "per show", pricingMode: "event",
      vibeBadge: "Hinglish Emcee · Kitty & Sangeet",
      heroImg: "img/entertainment-2.webp",
      events: ["Kitty", "Corporate", "Birthday", "Sangeet"],
      taglineQuote: "“Ek boring silence nahi aane deta — Kitty Tambola se lekar Sangeet Family Awards tak crowd poora hassa-hassa ke pagal!”",
      tagline: "Witty Hinglish crowd-energizer for Ladies Kitty games, Sangeet family hosting & corporate townhalls.",
      about: "Kanpur aur Lucknow mein 175+ shows host karne wale Anchor Kabir har event se 3 din pehle parivaar ke inside jokes, couple stories aur customized Tambola tickets tayyar karte hain.",
      chips: ["Custom Script & Games", "Digital & Classic Tambola", "Sangeet Family Roasts", "Bilingual Fluent"],
      scales: [
        { kind: "Kitty / Birthday", name: "2.5-Hr Game Master + Props", cap: "20–150 Guests · Interactive Crowd Games", pct: 76 },
        { kind: "Grand Sangeet / Gala", name: "Full 4-Hr Show-Runner MC", cap: "150–800 Guests · Stage & Choreo Cues", pct: 95 }
      ],
      highlights: ["3-day prior customization call to learn family/office inside jokes", "Brings branded Tambola boards, buzzers, sashes & props", "Fluent clean Hindi & polished English without cringe jokes", "Handles backstage dance queue so DJ & entries run smoothly"],
      facts: [["Base Hub", "Civil Lines, Kanpur"], ["Languages", "Clean Hinglish, Hindi, English"], ["Props Brought", "Buzzers, Sashes, Game Cards"], ["Duration", "2.5–4.5 Hrs"], ["Prep Call", "Included 3 Days Prior"], ["Best For", "Kitty, Sangeet, Corporate, Bday"], ["Attire", "Tuxedo / Bandhgala"], ["Lead Time", "5–30 days prior"]],
      guarantees: ["Zero Cringe/Vulgar Jokes", "3-Day Prior Script Call", "Game Props Included", "Smooth Stage Cues", "Backup Cordless Sync"],
      tiers: [
        { tag: "Kitty & Birthday", name: "Game Master + Tambola Host", sub: "2.5 hrs · Ladies kitty, kids birthday or family bash", items: ["5 Customized Ice-Breaker & Couple/Friend Games", "Custom Theme Tambola Tickets + Fun Giveaways", "Upbeat Stage Hosting (Clean Family Humor)"], price: 7500, feat: false },
        { tag: "Sabse Zyada Hit", name: "Corporate Gala & Awards Emcee", sub: "4 hrs · Offsites, dealer meets & milestones", items: ["Formal Polished Bilingual Stage Opening & Flow", "Interactive Team Quiz + Award Presentation Cues", "After-Dinner Party Games & DJ Kickoff"], price: 18000, feat: true },
        { tag: "Grand Sangeet", name: "Sangeet Show-Runner & Host", sub: "5 hrs · Full family dance performances + couple games", items: ["Pre-Written Family Roast & Dance Intro Shayari", "Live Shoe-Game / Couple Compatibility Challenge", "Backstage Track & Entry Queue Coordination"], price: 30000, feat: false }
      ]
    },
    {
      id: "wonderkids-crew", cat: "entertainment", catLabel: "Tent, Anchors & Fun", area: "Kakadeo", areaGroup: "kakadeo-west",
      rating: "4.8", bookings: "250+", exp: "7 yrs", minPrice: 4000, maxPrice: 18000, priceText: "₹4,000 – ₹18,000", unit: "per party", pricingMode: "event",
      vibeBadge: "Kids Magician · Mascot · Tattoo",
      heroImg: "https://images.unsplash.com/photo-1680459520309-189cf5b22212?auto=format&fit=crop&w=1000&q=80",
      events: ["Birthday", "Family", "Kitty"],
      taglineQuote: "“Bacche 35 minute bina phone ke taaliyan bajate reh jayein — Comedy Magic, Mascot dance aur fresh Cotton Candy!”",
      tagline: "Kid-safe sanitized entertainment: comedy magician, cartoon mascots, glitter tattoos & candy floss cart.",
      about: "Parents ka tension khatam karne wala kids fun crew — jahan bacche magic tricks, tattoo art, balloon twisting aur cotton candy mein busy rehte hain aur bade aaraam se party enjoy kar sakte hain.",
      chips: ["35-Min Comedy Magician", "Skin-Safe Glitter Tattoo", "Cartoon Mascots", "Popcorn & Candy Cart"],
      scales: [
        { kind: "Duo Pack", name: "Magician + Tattoo Artist", cap: "15–60 Kids · Home or Café Party", pct: 70 },
        { kind: "Carnival Zone", name: "4 Activities + Popcorn + Bouncy", cap: "60–200 Kids · Full Lawn Fair Setup", pct: 92 }
      ],
      highlights: ["Dermatologist-safe, washable water-based face & tattoo glitters", "Sanitized mascot costumes (Chhota Bheem, Mickey, Minnie, Peppa)", "Includes unlimited fresh cotton candy & butter popcorn cups", "Friendly kid-trained hosts who involve shy children too"],
      facts: [["Base Hub", "Kakadeo, Kanpur"], ["Safety", "Non-Toxic Washable Inks"], ["Mascots", "Mickey, Bheem, Minion, Peppa"], ["Magic Show", "35–45 Mins Comedy Stage"], ["Snacks", "Unlimited Sugar Candy / Popcorn"], ["Setup Spot", "Minimal 6×6 ft Corner"], ["Lead Time", "2–15 days prior"], ["Ages", "2 to 12 Yrs Entertained"]],
      guarantees: ["Hypoallergenic Tattoo Inks", "Sanitized Mascot Suits", "Unlimited Candy Cups", "Punctual 30-Min Prep", "Clean Pack-Up"],
      tiers: [
        { tag: "Home / Café", name: "Magic + Glitter Tattoo Duo", sub: "2.5 hrs · Up to 40 kids", items: ["35-Min Interactive Comedy Magic Show (Birthday Star Helper)", "2.5 Hrs Non-Toxic Glitter & Stencil Tattoo Artist", "Clean Music & Fun Balloon Sculptures"], price: 4000, feat: false },
        { tag: "Sabse Zyada Hit", name: "4-Activity Fun Fair Zone", sub: "3.5 hrs · 40–100 kids banquet birthday", items: ["Comedy Magic Show + Tattoo & Nail Art", "1 Cartoon Mascot for Cake Cutting & Dance", "Balloon Twister + Unlimited Cotton Candy Cart"], price: 11500, feat: true },
        { tag: "Mega Carnival", name: "Carnival + Bouncy Castle", sub: "4 hrs · Grand kids carnival or corporate family day", items: ["Inflatable Sanitized Bouncy Castle + Operator", "Magician + Puppet Show + Tattoo + Mascot Duo", "Unlimited Popcorn & Candy Floss Cart + Game Stalls"], price: 18000, feat: false }
      ]
    },
    {
      id: "maharaja-tent-dg", cat: "entertainment", catLabel: "Tent, Anchors & Fun", area: "Fazalganj", areaGroup: "south-kanpur",
      rating: "4.8", bookings: "160+", exp: "16 yrs", minPrice: 25000, maxPrice: 300000, priceText: "₹25,000 – ₹3.0L", unit: "per event", pricingMode: "event",
      vibeBadge: "AC German Hanger · Silent DG",
      heroImg: "img/entertainment.webp",
      events: ["Shaadi", "Corporate", "Pooja"],
      taglineQuote: "“Garmi ho ya achanak baarish — Waterproof AC German Hanger pandal aur 125 kVA Silent DG ke saath 100% weather-proof jashn!”",
      tagline: "Rain-proof AC German Hanger pandals, white Pagoda stalls, VVIP chandeliers, mist fans & silent DG sets.",
      about: "Khule plot, society park ya farmhouse par 5-star AC banquet hall khada karne wali Kanpur ki experienced tent & infrastructure company. Har joint earthing & wind-load checked hoti hai.",
      chips: ["Waterproof Hanger Tent", "62–125 kVA Silent DG", "Tower AC & Mist Fans", "Red Carpet & Seating"],
      scales: [
        { kind: "Home / Lawn Canopy", name: "Waterproof Canopy + Chairs + Lights", cap: "Up to 250 Guests · Park, Lawn or Plot", pct: 70 },
        { kind: "AC German Hanger", name: "Full Clear-Span AC Pandal", cap: "400–2,500 Guests · Shaded + Chandeliers", pct: 98 }
      ],
      highlights: ["100% waterproof PVC-coated roofs with sealed rain sidewalls", "Acoustic-hooded silent 62 & 125 kVA DG sets with operator", "Spotless synthetic green/red carpets, chiavari chairs & chandeliers", "Fast 18-hour build completion before wedding/expo morning"],
      facts: [["Godown Hub", "Fazalganj, Kanpur"], ["Structures", "30×60 to 80×150 ft Hangers"], ["Power", "62.5 & 125 kVA Silent DG"], ["Cooling", "Tower ACs, Coolers, Mist Fans"], ["Furniture", "Velvet Sofas, Gold Chairs"], ["Build Lead", "18–24 Hrs Prior Access"], ["Safety", "Earthing & Wind Anchored"], ["GST", "Available for Corporate"]],
      guarantees: ["100% Rain-Proof Guarantee", "Silent Acoustic DG Set", "Clean Fresh Carpets", "Certified Truss Anchoring", "5-Hr Fuel Included"],
      tiers: [
        { tag: "Home / Park", name: "Waterproof Canopy & Seating", sub: "Up to 200 guests · Haldi, pooja or colony plot", items: ["30×45 ft Waterproof Draped Canopy + Clean Carpet", "100 Cushioned Chairs + 10 Round Tables + Linen", "Warm LED Halogens & Ceiling Fans"], price: 25000, feat: false },
        { tag: "Sabse Zyada Hit", name: "Pagoda Stalls + 62 kVA DG", sub: "200–600 guests · Exhibition, corporate or mela", items: ["6 White 10×10 ft Pagoda Canopies + Sidewalls", "62.5 kVA Silent Acoustic DG Set (5 Hrs Fuel Included)", "4 Mist Fans / Coolers + Clean Walkways"], price: 65000, feat: true },
        { tag: "Royal 5-Star Pandal", name: "Full AC German Hanger", sub: "500–2,000 guests · Clear-span luxury wedding hall", items: ["45×100 ft Draped Hanger Pandal + Crystal Chandeliers", "8 Tower AC Units + 125 kVA Silent DG Backup", "VVIP Sofa Lounges + Raised Stage + Full Carpet"], price: 240000, feat: false }
      ]
    }
  ];

  const COMBOS = {
    shaadi: { label: "Shaadi Trio", eventType: "Grand Shaadi / Baraat", ids: ["dj-aaryan", "awadhi-zaika", "acharya-devendra", "genda-phool", "lenswala-kanpur"] },
    birthday: { label: "Birthday Combo", eventType: "Birthday Bash", ids: ["kanpur-bassline", "pastel-dreams", "wonderkids-crew", "chitrakatha-reels"] },
    kitty: { label: "Kitty Squad", eventType: "Kitty Party", ids: ["swadisht-live", "anchor-kabir", "kanpur-shringaar", "chitrakatha-reels"] },
    pooja: { label: "Pooja & Griha Pravesh", eventType: "Pooja / Family", ids: ["pt-raghavendra", "brijwasi-halwai", "genda-phool", "shehnai-folk"] },
    corporate: { label: "Corporate Night", eventType: "Corporate Offsite", ids: ["nawab-sufi-dj", "awadhi-zaika", "rangrez-stage", "anchor-kabir"] }
  };

  /* =========================================================
     STATE & DOM
     ========================================================= */
  let activeCat = "all";
  let activeArea = "all";
  let activeEvent = "all";
  let query = "";
  let activeVendorIdx = 0;
  let activeGalIdx = 0;
  let estScale = 150;
  const squad = new Set();
  const delivPicks = new Set();

  const listView = document.getElementById("vnListingView");
  const profileView = document.getElementById("vnProfileView");

  const catTilesEl = document.getElementById("vendorCatTiles");
  const catPillsEl = document.getElementById("vendorCatPills");
  const gridEl = document.getElementById("vendorGrid");
  const emptyEl = document.getElementById("vendorEmpty");
  const countEl = document.getElementById("vendorResultsCount");
  const searchEl = document.getElementById("vendorSearch");
  const areaEl = document.getElementById("vendorArea");
  const eventEl = document.getElementById("vendorEvent");
  const resetBtn = document.getElementById("vendorReset");
  const squadDockCount = document.getElementById("squadDockCount");

  const squadListEl = document.getElementById("squadList");
  const squadCountText = document.getElementById("squadCountText");
  const clearSquadBtn = document.getElementById("clearSquadBtn");

  const formEl = document.getElementById("squadForm");
  const fEvent = document.getElementById("fEvent");
  const fDate = document.getElementById("fDate");
  const fGuests = document.getElementById("fGuests");
  const fArea = document.getElementById("fArea");
  const fName = document.getElementById("fName");
  const fPhone = document.getElementById("fPhone");
  const fNote = document.getElementById("fNote");

  const pvTitle = document.getElementById("pvTitle");
  const pvEvent = document.getElementById("pvEvent");
  const pvDate = document.getElementById("pvDate");
  const pvGuests = document.getElementById("pvGuests");
  const pvArea = document.getElementById("pvArea");
  const pvVendors = document.getElementById("pvVendors");
  const pvCount = document.getElementById("pvCount");
  const pvDoneBox = document.getElementById("pvDoneBox");
  const pvWaDirect = document.getElementById("pvWaDirect");

  document.querySelectorAll(".js-vn-total").forEach(el => { el.textContent = VENDORS.length; });

  // Sticky Nav
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > 36);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* =========================================================
     VIEW 1: DIRECTORY WITH IMAGES
     ========================================================= */
  function renderCategoryTilesAndPills() {
    if (catTilesEl) {
      catTilesEl.innerHTML = CATEGORIES.map(c => {
        const cnt = VENDORS.filter(v => v.cat === c.id).length;
        return `
          <button type="button" class="cat-tile ${activeCat === c.id ? "is-active" : ""}" data-cat="${c.id}">
            <div class="cat-tile__img">
              <img src="${c.img}" alt="${c.name} Kanpur" loading="lazy">
              <span class="cat-tile__cnt cat-tile__cnt--icon" aria-hidden="true">${c.icon}</span>
              <span class="cat-tile__cnt">${cnt} Crews</span>
            </div>
            <div class="cat-tile__body">
              <h3>${c.name}</h3>
              <p>${c.desc}</p>
              <div class="cat-tile__from">Starting ${c.from} →</div>
            </div>
          </button>`;
      }).join("");

      catTilesEl.querySelectorAll(".cat-tile").forEach(btn => {
        btn.addEventListener("click", () => selectCategory(btn.dataset.cat, true));
      });
    }

    if (catPillsEl) {
      catPillsEl.querySelectorAll(".cat-pill").forEach(btn => {
        btn.setAttribute("aria-pressed", String(btn.dataset.cat === activeCat));
        if (!btn.dataset.bound) {
          btn.dataset.bound = "1";
          btn.addEventListener("click", () => selectCategory(btn.dataset.cat, false));
        }
      });
    }
  }

  function selectCategory(catId, scrollToList) {
    activeCat = catId || "all";
    renderCategoryTilesAndPills();
    renderVendors();
    if (scrollToList) {
      document.getElementById("vendor-listing")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function filteredVendors() {
    const q = query.trim().toLowerCase();
    return VENDORS.map((v, i) => ({ v, i })).filter(({ v }) => {
      if (activeCat !== "all" && v.cat !== activeCat) return false;
      if (activeArea !== "all" && v.areaGroup !== activeArea) return false;
      if (activeEvent !== "all" && !v.events.some(e => e.toLowerCase().includes(activeEvent))) return false;
      if (q) {
        const hay = `${v.name} ${v.catLabel} ${v.area} ${v.vibeBadge} ${v.tagline} ${v.chips.join(" ")} ${v.events.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderVendors() {
    const items = filteredVendors();
    if (countEl) {
      const catObj = CATEGORIES.find(c => c.id === activeCat);
      countEl.textContent = `Showing ${items.length} of ${VENDORS.length} vendors · ${catObj ? catObj.name : "All Kanpur Crews"}`;
    }

    if (!items.length) {
      gridEl.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;

    gridEl.innerHTML = items.map(({ v, i }) => {
      const picked = squad.has(v.id);
      return `
        <article class="v-card ${picked ? "is-picked" : ""}" data-open-vendor="${i}" tabindex="0" role="button" aria-label="Open full profile for ${v.name}">
          <div class="v-card__media">
            <img src="${v.heroImg}" alt="${v.name} — ${v.catLabel}" loading="lazy">
            <span class="v-card__cat">${v.catLabel}</span>
            <span class="v-card__rating">★ ${v.rating} · ${v.bookings}</span>
            <span class="v-card__vibe">${v.vibeBadge}</span>
          </div>
          <div class="v-card__body">
            <div class="v-card__meta">
              <span>📍 ${v.area}, Kanpur · ${v.exp}</span>
              <span class="v-card__verified">✓ Verified</span>
            </div>
            <h3>${v.name}</h3>
            <p class="v-card__quote">${v.taglineQuote}</p>
            <div class="v-card__pricebox">
              <strong>${v.priceText}</strong>
              <small>${v.unit}</small>
            </div>
            <div class="v-card__chips">
              ${v.chips.map(ch => `<span>${ch}</span>`).join("")}
            </div>
            <div class="v-card__foot">
              <span class="btn btn--rani btn--sm">Poora Profile Dekho →</span>
              <button type="button" class="btn ${picked ? "btn--haldi" : "btn--peacock"} btn--sm js-toggle" data-id="${v.id}">
                ${picked ? "Squad ✓" : "+ Squad"}
              </button>
            </div>
          </div>
        </article>`;
    }).join("");
  }

  gridEl?.addEventListener("click", e => {
    const toggleBtn = e.target.closest(".js-toggle");
    if (toggleBtn) {
      e.stopPropagation();
      toggleSquad(toggleBtn.dataset.id);
      return;
    }
    const card = e.target.closest("[data-open-vendor]");
    if (card) openVendorProfile(Number(card.dataset.openVendor));
  });

  gridEl?.addEventListener("keydown", e => {
    const card = e.target.closest("[data-open-vendor]");
    if (card && !e.target.closest("button") && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openVendorProfile(Number(card.dataset.openVendor));
    }
  });

  function toggleSquad(id) {
    if (squad.has(id)) squad.delete(id);
    else squad.add(id);
    renderVendors();
    renderSquad();
    if (!profileView.hidden) {
      syncProfileSquadButton(VENDORS[activeVendorIdx]);
    }
  }

  function renderSquad() {
    const selected = VENDORS.filter(v => squad.has(v.id));
    const n = selected.length;
    if (squadDockCount) squadDockCount.textContent = String(n);
    if (squadCountText) squadCountText.textContent = `${n} ${n === 1 ? "vendor" : "vendors"} selected`;
    if (pvCount) pvCount.textContent = `${n} ${n === 1 ? "Vendor" : "Vendors"}`;

    if (!n) {
      squadListEl.innerHTML = `<div class="squad-empty">Abhi koi vendor add nahi hai. Upar kisi bhi vendor card par <strong>"+ Squad"</strong> dabayein ya neeche ek quick preset chunein!</div>`;
    } else {
      squadListEl.innerHTML = selected.map(v => `
        <div class="squad-item">
          <div>
            <strong>${v.name}</strong>
            <small>${v.catLabel} · ${v.area} · ${v.priceText} (${v.unit})</small>
          </div>
          <button type="button" data-remove="${v.id}">Remove ×</button>
        </div>`).join("");

      squadListEl.querySelectorAll("[data-remove]").forEach(btn => {
        btn.addEventListener("click", () => toggleSquad(btn.dataset.remove));
      });
    }
    updatePreview();
  }

  function updatePreview() {
    const selected = VENDORS.filter(v => squad.has(v.id));
    const host = fName.value.trim();
    const ev = fEvent.value || "Custom Event";
    pvTitle.textContent = host ? `${host}'s ${ev} Squad` : `${ev} — Vendor Squad`;
    pvEvent.textContent = ev;
    pvDate.textContent = fDate.value || "Flexible Date";
    pvGuests.textContent = `${fGuests.value || 150} Mehmaan`;
    pvArea.textContent = fArea.value || "Kanpur";
    pvVendors.textContent = selected.length ? selected.map(v => v.name).join(", ") : "Select vendors above";
  }

  /* =========================================================
     VIEW 2: FULL ADVANCED VENDOR PROFILE (Matches venue.html)
     ========================================================= */
  function showListing(updateHash = true) {
    profileView.hidden = true;
    listView.hidden = false;
    if (updateHash && location.hash) {
      history.pushState(null, "", "index.html");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openVendorProfile(idx, updateHash = true) {
    activeVendorIdx = (idx + VENDORS.length) % VENDORS.length;
    const v = VENDORS[activeVendorIdx];
    listView.hidden = true;
    profileView.hidden = false;
    populateProfile(v);
    if (updateHash) {
      history.pushState({ vendorId: v.id }, "", `#vendor=${v.id}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncProfileSquadButton(v) {
    const btn = document.getElementById("vnHeroSquadBtn");
    if (!btn || !v) return;
    const inSq = squad.has(v.id);
    btn.textContent = inSq ? "✓ Squad Mein Added (View Below)" : "+ Squad Mein Jodo";
    btn.className = `btn ${inSq ? "btn--haldi" : "btn--peacock"}`;
  }

  function populateProfile(v) {
    delivPicks.clear();
    const gallery = [
      { tab: "Signature", title: `${v.name} — Signature View`, sub: `${v.area} · ${v.vibeBadge}`, src: v.heroImg },
      ...(CAT_GALLERIES[v.cat] || []).slice(1)
    ];
    v._activeGallery = gallery;

    // Hero & Crumb
    document.getElementById("vnCrumbType").textContent = `${v.catLabel} · ${v.area}`;
    document.getElementById("vnCrumbName").textContent = v.name;
    document.getElementById("vnHeroKicker").textContent = `Kanpur Verified ${v.catLabel} · ${v.vibeBadge} · ₹0 Brokerage`;
    document.getElementById("vnHeroCat").textContent = `${v.catLabel} · ${v.area}, Kanpur`;
    document.getElementById("vnHeroName").textContent = v.name;
    document.getElementById("vnHeroQuote").textContent = v.taglineQuote;
    document.getElementById("vnHeroSub").textContent = v.tagline;
    document.getElementById("vnHeroImg").src = v.heroImg;
    document.getElementById("vnHeroImg").alt = v.name;
    document.getElementById("vnHeroSeal").innerHTML = `★ ${v.rating}<br>${v.bookings}<br>Events`;
    document.getElementById("vnHeroPrice").textContent = INR(v.minPrice);
    document.getElementById("vnHeroUnit").textContent = `${v.unit} · Zero Commission`;
    document.getElementById("vnHeroBadges").innerHTML = [
      `${v.exp} Experience`, `${v.bookings} Kanpur Events`, `Events: ${v.events.join(" / ")}`, `${v.area}`
    ].map(b => `<span>${b}</span>`).join("");

    syncProfileSquadButton(v);

    const waBase = `https://wa.me/918933073307?text=`;
    document.getElementById("vnHeroWa").href = waBase + encodeURIComponent(`Namaste PartyBala, mujhe ${v.name} (${v.catLabel}, ${v.area}) ki dates aur final rates chahiye.`);
    document.getElementById("vnTermsWa").href = waBase + encodeURIComponent(`Namaste PartyBala, please clarify T&C / booking rules for ${v.name}.`);

    // X-Ray Card
    document.getElementById("vnDetailKicker").textContent = `${v.catLabel} X-Ray — ${v.name}`;
    document.getElementById("vnCardTag").textContent = `${v.catLabel} · ${v.area}`;
    document.getElementById("vnCardName").textContent = v.name;
    document.getElementById("vnCardRating").textContent = v.rating;
    document.getElementById("vnCardAbout").textContent = v.about;
    document.getElementById("vnCardStats").innerHTML = [
      ["Experience", v.exp],
      ["Events Done", v.bookings],
      ["Starting Rate", INR(v.minPrice)],
      ["Local Hub", v.area.split("/")[0].trim()]
    ].map(([l, val]) => `<div class="vn-stat"><small>${l}</small><b>${val}</b></div>`).join("");

    document.getElementById("vnGalleryTabs").innerHTML = gallery.map((g, gi) =>
      `<button type="button" class="vn-tab" data-gidx="${gi}" aria-pressed="${gi === 0}">${g.tab}</button>`
    ).join("");
    renderGalleryTab(v, 0);

    document.getElementById("vnScales").innerHTML = v.scales.map(s => `
      <div class="vn-space">
        <small>${s.kind}</small>
        <strong>${s.name}</strong>
        <span>${s.cap}</span>
        <i class="vn-space__bar"><b style="width:${s.pct}%"></b></i>
      </div>`).join("");

    document.getElementById("vnHighlights").innerHTML = v.highlights.map(h => `<li>${h}</li>`).join("");
    document.getElementById("vnFacts").innerHTML = v.facts.map(([k, val]) => `<div><dt>${k}</dt><dd>${val}</dd></div>`).join("");
    document.getElementById("vnOccasions").innerHTML = v.events.map(o => `<li>${o}</li>`).join("");
    document.getElementById("vnGuarantees").innerHTML = v.guarantees.map(a => `<li>✓ ${a}</li>`).join("");
    switchDetailTab("crew");

    // Packages & Smart Estimator
    document.getElementById("vnPkgKicker").textContent = `${v.name} — Package Calculator`;
    const slider = document.getElementById("vnEstRange");
    const estLbl = document.getElementById("vnEstLabel");
    const estHint = document.getElementById("vnEstHint");
    if (v.pricingMode === "plate") {
      slider.min = "40"; slider.max = "1000"; slider.step = "10";
      estScale = 150;
      slider.value = "150";
      estLbl.textContent = "Kitne mehmaan ya plates chahiye?";
      estHint.textContent = "Slider ghumaao aur total catering / group estimate dekho";
    } else {
      slider.min = "1"; slider.max = "4"; slider.step = "1";
      estScale = 1;
      slider.value = "1";
      estLbl.textContent = "Kitne functions ya slots ke liye chahiye?";
      estHint.textContent = "1 se 4 functions (e.g. Haldi + Sangeet + Shaadi) select karein";
    }
    renderProfilePackages(v);

    // Deliverables Checklist
    const delivs = CAT_DELIVERABLES[v.cat] || [];
    renderProfileDeliverables(v, delivs);

    // Terms
    const ruleTags = ["Advance & Date", "Rule & Timing", "Requirement", "Backup & Overtime", "Reschedule", "Zero Hidden Fee"];
    const terms = CAT_TERMS[v.cat] || [];
    document.getElementById("vnTermsKicker").textContent = `${v.name} — Seedhi Baat, No Bakwas (T&C)`;
    document.getElementById("vnTermsGrid").innerHTML = terms.map((t, ti) => `
      <article class="vn-term">
        <div class="vn-term__top">
          <span class="vn-term__num">Rule 0${ti + 1}</span>
          <span class="vn-term__tag">${ruleTags[ti] || "Policy"}</span>
        </div>
        <h3>${t.title}</h3>
        <p>${t.body}</p>
      </article>`).join("");
    document.getElementById("vnTermsSummary").textContent = `PartyBala Verified Guarantee for ${v.name}: Written WhatsApp quote mein sab included hai — zero surprise surcharge!`;
  }

  function renderGalleryTab(v, idx) {
    const gal = v._activeGallery || CAT_GALLERIES[v.cat] || [];
    activeGalIdx = (idx + gal.length) % gal.length;
    const item = gal[activeGalIdx];
    if (!item) return;
    const imgEl = document.getElementById("vnGalleryImg");
    imgEl.src = item.src;
    imgEl.alt = `${v.name} — ${item.title}`;
    document.getElementById("vnGalleryCount").textContent = `Photo ${activeGalIdx + 1} / ${gal.length}`;
    document.getElementById("vnGalleryTitle").textContent = item.title;
    document.getElementById("vnGallerySub").textContent = item.sub;
    document.querySelectorAll(".vn-tab").forEach((b, k) => b.setAttribute("aria-pressed", String(k === activeGalIdx)));
  }

  function switchDetailTab(key) {
    document.querySelectorAll(".vn-dtab").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.dtab === key)));
    document.querySelectorAll(".vn-dpanel").forEach(p => { p.hidden = p.dataset.dpanel !== key; });
  }

  function renderProfilePackages(v) {
    const isPlate = v.pricingMode === "plate";
    document.getElementById("vnEstVal").textContent = String(estScale);
    document.getElementById("vnEstUnit").textContent = isPlate ? "plates" : (estScale === 1 ? "function" : "functions");

    document.getElementById("vnPkgGrid").innerHTML = v.tiers.map(p => {
      const est = p.price * estScale;
      const unitTxt = isPlate ? "/ plate" : "/ event";
      const waMsg = `Namaste PartyBala! Mujhe ${v.name} (${v.area}) ka "${p.name}" (${INR(p.price)} ${unitTxt} · ${estScale} ${isPlate ? "plates" : "functions"} ≈ ${INR(est)}) book karna hai.`;
      return `
        <article class="vn-pkg ${p.feat ? "vn-pkg--feat" : ""}">
          <span class="vn-pkg__tag">${p.tag}</span>
          <h3>${p.name}</h3>
          <p class="vn-pkg__sub">${p.sub}</p>
          <ul>${p.items.map(it => `<li>${it}</li>`).join("")}</ul>
          <div class="vn-pkg__pricebox">
            <div class="vn-pkg__price">${INR(p.price)} <small>${unitTxt}</small></div>
            <div class="vn-pkg__est">Estimated (${estScale} ${isPlate ? "plates" : "slots"}): <strong>${INR(est)}*</strong></div>
          </div>
          <a class="btn ${p.feat ? "btn--rani" : "btn--kattha"}" href="https://wa.me/918933073307?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener">${p.name} Lock Karein ↗</a>
        </article>`;
    }).join("");
  }

  function renderProfileDeliverables(v, list) {
    document.getElementById("vnDelivGrid").innerHTML = list.map(d => {
      const picked = delivPicks.has(d.title);
      return `
        <article class="vn-dcard ${picked ? "is-picked" : ""}">
          <div class="vn-dcard__top"><span>✦ ${d.group}</span><span>Verified</span></div>
          <h4>${d.title}</h4>
          <p>${d.desc}</p>
          <button type="button" data-deliv="${d.title}">${picked ? "✓ Shortlisted" : "+ Quote Mein Daalo"}</button>
        </article>`;
    }).join("");

    const n = delivPicks.size;
    document.getElementById("vnDelivCount").textContent = `${n} ${n === 1 ? "item" : "items"} shortlisted`;
    const names = [...delivPicks];
    document.getElementById("vnDelivNames").textContent = n ? names.join(" · ") : "Kisi bhi deliverable par click karke custom quote list banayein.";
    const waText = n
      ? `Namaste PartyBala! ${v.name} (${v.area}) ke liye mujhe yeh specific requirements chahiye:\n• ${names.join("\n• ")}`
      : `Namaste PartyBala! Mujhe ${v.name} (${v.area}) ki full deliverables list aur rate sheet chahiye.`;
    document.getElementById("vnDelivWa").href = `https://wa.me/918933073307?text=${encodeURIComponent(waText)}`;
  }

  // Profile UI events
  document.getElementById("vnHeroBack")?.addEventListener("click", () => showListing(true));
  document.getElementById("vnBackToList")?.addEventListener("click", () => showListing(true));
  document.getElementById("vnBottomBack")?.addEventListener("click", () => showListing(true));
  document.getElementById("navAllVendors")?.addEventListener("click", e => {
    if (!profileView.hidden) { e.preventDefault(); showListing(true); }
  });
  document.getElementById("vnPrevVendor")?.addEventListener("click", () => openVendorProfile(activeVendorIdx - 1));
  document.getElementById("vnNextVendor")?.addEventListener("click", () => openVendorProfile(activeVendorIdx + 1));

  document.getElementById("vnHeroSquadBtn")?.addEventListener("click", () => {
    toggleSquad(VENDORS[activeVendorIdx].id);
  });

  document.getElementById("vnGalPrev")?.addEventListener("click", () => renderGalleryTab(VENDORS[activeVendorIdx], activeGalIdx - 1));
  document.getElementById("vnGalNext")?.addEventListener("click", () => renderGalleryTab(VENDORS[activeVendorIdx], activeGalIdx + 1));
  document.getElementById("vnGalleryTabs")?.addEventListener("click", e => {
    const b = e.target.closest("[data-gidx]");
    if (b) renderGalleryTab(VENDORS[activeVendorIdx], Number(b.dataset.gidx));
  });

  document.querySelectorAll(".vn-dtab").forEach(btn => {
    btn.addEventListener("click", () => switchDetailTab(btn.dataset.dtab));
  });

  document.getElementById("vnEstRange")?.addEventListener("input", e => {
    estScale = Number(e.target.value);
    renderProfilePackages(VENDORS[activeVendorIdx]);
  });

  document.getElementById("vnDelivGrid")?.addEventListener("click", e => {
    const btn = e.target.closest("[data-deliv]");
    if (!btn) return;
    const title = btn.dataset.deliv;
    if (delivPicks.has(title)) delivPicks.delete(title);
    else delivPicks.add(title);
    const v = VENDORS[activeVendorIdx];
    renderProfileDeliverables(v, CAT_DELIVERABLES[v.cat] || []);
  });

  /* =========================================================
     LISTING FILTERS, SQUAD FORM & ROUTING
     ========================================================= */
  searchEl?.addEventListener("input", () => { query = searchEl.value; renderVendors(); });
  areaEl?.addEventListener("change", () => { activeArea = areaEl.value; renderVendors(); });
  eventEl?.addEventListener("change", () => { activeEvent = eventEl.value; renderVendors(); });
  resetBtn?.addEventListener("click", () => {
    activeCat = "all"; activeArea = "all"; activeEvent = "all"; query = "";
    if (searchEl) searchEl.value = "";
    if (areaEl) areaEl.value = "all";
    if (eventEl) eventEl.value = "all";
    renderCategoryTilesAndPills();
    renderVendors();
  });

  document.querySelectorAll("[data-combo]").forEach(btn => {
    btn.addEventListener("click", () => {
      const c = COMBOS[btn.dataset.combo];
      if (!c) return;
      c.ids.forEach(id => squad.add(id));
      if (fEvent) fEvent.value = c.eventType;
      renderVendors();
      renderSquad();
    });
  });

  clearSquadBtn?.addEventListener("click", () => {
    squad.clear();
    renderVendors();
    renderSquad();
  });

  [fEvent, fDate, fGuests, fArea, fName, fPhone, fNote].forEach(el => {
    el?.addEventListener("input", updatePreview);
    el?.addEventListener("change", updatePreview);
  });

  formEl?.addEventListener("submit", e => {
    e.preventDefault();
    if (!fName.value.trim() || !fPhone.value.trim()) {
      alert("Kripya apna naam aur WhatsApp number daalein!");
      return;
    }
    const selected = VENDORS.filter(v => squad.has(v.id));
    const vendorNames = selected.length ? selected.map(v => `${v.name} (${v.priceText})`).join(", ") : "Need PartyBala recommendations";

    const lead = {
      type: "vendor_squad",
      eventType: fEvent.value,
      date: fDate.value || "Flexible",
      guests: fGuests.value || "150",
      area: fArea.value || "Kanpur",
      name: fName.value.trim(),
      phone: fPhone.value.trim(),
      vendors: selected.map(v => v.name),
      note: fNote.value.trim(),
      ts: new Date().toISOString()
    };
    try {
      const existing = JSON.parse(localStorage.getItem("pb_leads") || "[]");
      existing.push(lead);
      localStorage.setItem("pb_leads", JSON.stringify(existing));
    } catch (_) {}

    const msg = [
      `Namaste PartyBala! Vendor Squad Availability Check:`,
      `• Host: ${lead.name} (${lead.phone})`,
      `• Event: ${lead.eventType} | Date: ${lead.date}`,
      `• Mehmaan: ${lead.guests} | Kanpur Area: ${lead.area}`,
      `• Shortlisted Vendors: ${vendorNames}`,
      lead.note ? `• Special Note: ${lead.note}` : ""
    ].filter(Boolean).join("\n");

    const waUrl = `https://wa.me/918933073307?text=${encodeURIComponent(msg)}`;
    if (pvWaDirect) pvWaDirect.href = waUrl;
    if (pvDoneBox) pvDoneBox.hidden = false;
    window.open(waUrl, "_blank", "noopener");
  });

  function applyRoute() {
    const rawHash = window.location.hash.replace("#", "").trim();
    if (rawHash.startsWith("vendor=")) {
      const vid = rawHash.slice(7);
      const idx = VENDORS.findIndex(v => v.id === vid);
      if (idx !== -1) {
        openVendorProfile(idx, false);
        return;
      }
    }

    // Ensure listing view is shown when not viewing a specific #vendor=...
    if (!profileView.hidden) {
      profileView.hidden = true;
      listView.hidden = false;
    }

    const params = new URLSearchParams(window.location.search);
    const qCat = params.get("cat");
    const valid = new Set(CATEGORIES.map(c => c.id));
    if (qCat && valid.has(qCat)) {
      selectCategory(qCat, true);
    } else if (rawHash && valid.has(rawHash)) {
      selectCategory(rawHash, true);
    } else {
      renderCategoryTilesAndPills();
      renderVendors();
    }
  }

  window.addEventListener("popstate", applyRoute);
  window.addEventListener("hashchange", applyRoute);
  renderSquad();
  applyRoute();
})();
