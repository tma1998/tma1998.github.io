/* =====================================================================
   EDIT YOUR CONTENT HERE
   Change the words between the quotes. Keep the quotes, commas and brackets.
   ===================================================================== */

const tickerWords = ["Websites", "Logos", "Flyers", "Online shops", "Brand identity", "Social media graphics", "Free community sites", "Motion logos", "Video reels", "Harare to the world"];

/* Case study: the key decisions behind Sparkle & Shine */
const caseMoves = [
  ["A brand from a conversation", "The client told us what the business was about. We made the logo, the sparkle style, the pictures and every line of copy from that one chat."],
  ["WhatsApp first", "Booking happens on WhatsApp, because that's where Harare families already are. Every section ends with a one-tap button."],
  ["Written for real lives", "Six short stories (busy parents, visitors on Saturday, Zimbabweans abroad booking for Mhamha) so each customer sees themselves."],
  ["Trust built in", "Clear promises up front: cleaning with your own products, service in four named areas, any day that suits you."],
  ["A reason to return", "Cleaning tips, quizzes and games that keep the brand in front of customers between bookings."]
];

/* Mak'arpenter, our own business: the key decisions behind the site */
const ownMoves = [
  ["Written for carpenters", "Carpenters win the job and need a design to show their client, so the site speaks to them first."],
  ["See it before you ask", "Pick a shape or a colour and the example room changes straight away, so nobody has to imagine it."],
  ["Questions that fit the furniture", "A kitchen asks different things from a wardrobe. Each of the 12 kinds has its own shapes and choices."],
  ["No measuring stress", "Rough sizes are enough to begin, and any box left empty means \"advise me\"."],
  ["One brief, ready to send", "Every answer is gathered into one message for WhatsApp or email, so a quotation can start from it."]
];

const services = [
  { title: "Business websites", text: "A professional home for your business: services, prices, location and a WhatsApp button, so customers can find you and trust you.", tags: ["Up to 6 pages", "Google Maps", "SEO setup"] },
  { title: "Logos & brand identity", text: "A logo with meaning behind it, plus the colours, fonts and rules that make everything you put out look like one business.", tags: ["Logo", "Colours & fonts", "Vector files"] },
  { title: "Flyers & social graphics", text: "Flyers, posters, WhatsApp status and social media posts that match your brand and make people stop scrolling.", tags: ["Print-ready", "Social posts", "Status designs"] },
  { title: "Online shops", text: "Show your products beautifully and take orders by WhatsApp, EcoCash or card. Simple for you to update, easy for customers to buy.", tags: ["Product catalogue", "Order buttons", "Payments"] },
  { title: "Words & pictures", text: "Can't find the words or the photos? We write the copy and create the imagery, so you only need to tell us about your business.", tags: ["Copywriting", "Imagery", "Tone of voice"] },
  { title: "Portfolios & landing pages", text: "Image-first sites for creatives, and focused one-page sites for launches, events and campaigns.", tags: ["Galleries", "Sign-up forms", "Fast"] },
  { title: "Free community sites", text: "Schools, churches, NGOs and youth groups can apply for a free one-page website. A few places open every month.", tags: ["Free", "1 page", "Apply below"] }
];

/* Concept projects. Replace with real client work as you get it.
   theme: bg = background, fg = text, ac = accent, font = "serif" | "display" | "sans" */
const projects = [
  { name: "Mbare Bakes", kind: "Family bakery · Business website", did: "Brand colours, menu, daily specials and a one-tap WhatsApp order button.",
    url: "mbarebakes.co.zw", nav: ["Menu", "Order", "Visit"], headline: "Fresh bread, every morning.", sub: "Baked by hand in Mbare since 1998.", cta: "Order on WhatsApp",
    cards: [["Sourdough", "$2.50"], ["Buns × 6", "$1.80"], ["Birthday cake", "$18"]], art: "bread",
    theme: { bg: "#fff1e2", fg: "#3b1d0c", ac: "#e8590c", font: "serif" } },
  { name: "Lens & Light", kind: "Photographer · Portfolio", did: "A dark, image-first gallery with lazy loading and a simple booking form.",
    url: "lensandlight.photo", nav: ["Work", "Weddings", "Book"], headline: "Moments, kept.", sub: "Wedding & portrait photography.", cta: "Check dates",
    cards: [["Weddings", "from $350"], ["Portraits", "from $60"], ["Events", "from $120"]], art: "photos",
    theme: { bg: "#0f0f10", fg: "#f4f4f4", ac: "#f4f4f4", font: "sans" } },
  { name: "Mufaro Crafts", kind: "Craft co-operative · Online shop", did: "A catalogue of 40 handmade products with prices and WhatsApp ordering.",
    url: "mufarocrafts.com", nav: ["Shop", "Makers", "Story"], headline: "Made by hand. Made to last.", sub: "Baskets and homeware from 30 Zimbabwean makers.", cta: "Shop baskets",
    cards: [["Ilala basket", "$24"], ["Table mat", "$9"], ["Wall bowl", "$32"]], art: "weave",
    theme: { bg: "#f7c948", fg: "#17140c", ac: "#17140c", font: "display" } },
  { name: "Hope Youth Trust", kind: "Youth charity · Free community site", did: "Programmes, upcoming events and a volunteer sign-up, built free of charge.",
    url: "hopeyouth.org.zw", nav: ["Programmes", "Events", "Volunteer"], headline: "Every young person, a future.", sub: "Mentoring and skills for 600 youths a year.", cta: "Volunteer with us",
    cards: [["Mentoring", "Tuesdays"], ["Coding club", "Saturdays"], ["Sports", "Daily"]], art: "sun",
    theme: { bg: "#eaf2ff", fg: "#0b2550", ac: "#1d5bff", font: "sans" } },
  { name: "Chimanimani Lodge", kind: "Eco lodge · Booking site", did: "Rooms, activities and an enquiry form, with photos that load fast on lodge Wi-Fi.",
    url: "chimanimanilodge.com", nav: ["Rooms", "Hikes", "Book"], headline: "Wake up in the mountains.", sub: "Six cabins on the edge of the national park.", cta: "Check availability",
    cards: [["Forest cabin", "$75/night"], ["Family cabin", "$120/night"], ["Guided hike", "$15"]], art: "peaks",
    theme: { bg: "#1e3a2b", fg: "#f1ede2", ac: "#e0b45c", font: "serif" } }
];

/* Process: "from" and "to" are days in a 7-day week */
const steps = [
  { title: "Chat", text: "We meet where you prefer: your place, ours, or over coffee somewhere neutral. A call works too. We talk about your business and what the site must do.", from: 1, to: 1 },
  { title: "Design", text: "We send a full design preview. You give feedback and we refine it until it feels right.", from: 2, to: 3 },
  { title: "Build", text: "We build the real site, add your words and photos, and test it on phones, tablets and computers.", from: 4, to: 6 },
  { title: "Launch", text: "Your site goes live. We show you how to update it and stay on hand for questions.", from: 7, to: 7 }
];

/* PRICING
   Each plan: who it's for, what you get (with a plain explanation of each item),
   and what comes free. The comparison table below the cards reads from `comparison`. */
const plans = [
  { id: "three-page", name: "Three-page", price: "$40", per: "one-off · live in 3 to 5 days",
    who: "For a small business or side hustle that needs an honest, professional home online, fast.",
    items: [
      ["3 pages: Home, Services and Contact", "Home says what you do in one line. Services lists what you offer. Contact shows how to reach you."],
      ["Looks right on every phone", "Built for phones first, then tablets and computers. Pages open fast, even on small data bundles."],
      ["WhatsApp button and contact form", "Visitors tap once to chat with you on WhatsApp, or send a message that lands in your email."],
      ["Links to your socials", "Buttons to your Facebook, TikTok and Instagram, so people can follow you."],
      ["1 round of changes", "You review the finished site and send us one list of changes. We make them all."]
    ],
    free: ["Hosting, forever", "Secure padlock (https)", "Google-ready setup", "7 days of fixes after launch"],
    cta: "Choose Three-page", need: "Website", budget: "Under $50" },

  { id: "starter", name: "Starter", price: "$60", per: "one-off · live in about 5 days",
    who: "For a business that wants to show its work and be easy to find on a map.",
    items: [
      ["Everything in Three-page", ""],
      ["Up to 5 pages", "Room for About us, a gallery or menu and a page for each main service."],
      ["Photo gallery or menu", "Your best photos or your full menu or price list, neat and easy to scroll."],
      ["Google Maps location", "A map on your Contact page, so customers can find you in one tap."],
      ["2 rounds of changes", "Two rounds of feedback before launch instead of one."]
    ],
    free: ["Everything free in Three-page", "Visitor stats set up for you", "Launch graphic for your WhatsApp status", "14 days of support after launch"],
    cta: "Choose Starter", need: "Website", budget: "$50 to $100" },

  { id: "business", name: "Business", price: "$120", per: "one-off · live in about 7 days", tag: "Recommended", style: "best",
    who: "For an established business that wants customers to trust it, find it on Google and see what's new.",
    items: [
      ["Everything in Starter", ""],
      ["Up to 8 pages", "Enough for every service, a team or story page, FAQs and more."],
      ["Your latest posts on your site", "Your newest Facebook and TikTok posts show up on your website by themselves, so it never looks out of date."],
      ["Google Business Profile", "We set up or tidy your free Google listing, so you show on Google Maps and Search with your hours and photos."],
      ["Search basics", "Page titles, descriptions and wording chosen so the right people find you on Google."],
      ["Launch flyer and 3 social posts", "A flyer for print and status, plus three posts to announce your new site."],
      ["3 rounds of changes", ""]
    ],
    free: ["Everything free in Starter", "First-month visitor report: who visited, from where, and what they clicked", "1 month of support after launch"],
    cta: "Choose Business", need: "Website", budget: "$100 to $200" },

  { id: "brand-web", name: "Brand + Web", price: "$220", per: "one-off · live in about 10 days", tag: "The whole look", style: "full",
    who: "For a new or growing business that wants a logo, cards, posts and a website that all match.",
    items: [
      ["Everything in Business", ""],
      ["Logo, brand colours and fonts", "A logo made for you from a blank page, with the colours and fonts to use everywhere."],
      ["Business card and letterhead", "Print-ready files with bleed and crop marks, ready for any print shop."],
      ["9 social media posts with captions", "A full grid of posts in your new look, with the words written for you."],
      ["Motion logo with sound", "A short animated logo for your videos, reels and status."],
      ["Editable source files", "You get the original files, so the brand stays yours."]
    ],
    free: ["Everything free in Business", "One-page brand guide", "Profile picture and cover for Facebook and TikTok"],
    cta: "Choose Brand + Web", need: "Logo / brand", budget: "$200 to $300" },

  { id: "shop", name: "Shop", price: "$280+", per: "one-off · live in 2 to 3 weeks",
    who: "For anyone selling products who wants customers to browse, choose and order without a long chat.",
    items: [
      ["Everything in Business", ""],
      ["Catalogue of up to 30 products", "Each product with photos, price, sizes or colours. More products cost a little more, which is the +."],
      ["Order by WhatsApp or pay online", "Customers tap Order and their choice arrives in your WhatsApp, or they pay with a payment link."],
      ["Product photos tidied", "We crop, brighten and size your photos so the shop looks consistent."],
      ["Training video", "A short video showing you how to add products and change prices yourself."]
    ],
    free: ["Everything free in Business", "Easy stock and price updates", "1 month of support after launch"],
    cta: "Choose Shop", need: "Online shop", budget: "$300+" }
];

/* Bespoke: a blend of any plans and extras, priced around what the client really wants */
const bespoke = {
  title: "Bespoke: <em>your own blend</em>",
  text: "Not every business fits a box. Maybe you want the Three-page site with a logo, or a shop without the posts. Tell us what you really want and we'll build a package around it together. We agree the work and a fixed price before we start, so there are no surprises. The price moves with what you choose: add more and it goes up, leave things out and it comes down.",
  points: ["Mix anything from any plan", "Talk it through: in person, WhatsApp or a call", "A fixed price agreed before we start", "Pay in parts if that helps"],
  cta: "Build my blend", need: "Website", budget: "Bespoke / let's talk"
};

/* Comparison table. One value per plan, in the order of `plans` above.
   true = included, false = not included, text = included with detail. */
const comparison = [
  ["Pages", ["3", "Up to 5", "Up to 8", "Up to 8", "Shop + 8"]],
  ["Works on phones, tablets and computers", [true, true, true, true, true]],
  ["WhatsApp button and contact form", [true, true, true, true, true]],
  ["Links to your socials", [true, true, true, true, true]],
  ["Free hosting and secure padlock", [true, true, true, true, true]],
  ["Google-ready setup", [true, true, true, true, true]],
  ["Photo gallery or menu", [false, true, true, true, true]],
  ["Google Maps location", [false, true, true, true, true]],
  ["Visitor stats", [false, "Set up", "Set up + report", "Set up + report", "Set up + report"]],
  ["Launch graphic for your status", [false, true, true, true, true]],
  ["Latest Facebook and TikTok posts on your site", [false, false, true, true, true]],
  ["Google Business Profile", [false, false, true, true, true]],
  ["Search basics (titles and wording)", [false, false, true, true, true]],
  ["Social media posts", [false, false, "3", "9 with captions", "3"]],
  ["Logo, colours and fonts", [false, false, false, true, false]],
  ["Business card and letterhead", [false, false, false, true, false]],
  ["Motion logo with sound", [false, false, false, true, false]],
  ["Editable source files", [false, false, false, true, false]],
  ["Product catalogue and ordering", [false, false, false, false, "Up to 30"]],
  ["Rounds of changes", ["1", "2", "3", "3", "3"]],
  ["Support after launch", ["7 days", "14 days", "1 month", "1 month", "1 month"]],
  ["Time to go live", ["3 to 5 days", "About 5 days", "About 7 days", "About 10 days", "2 to 3 weeks"]]
];

/* Free with every website, whichever plan */
const freebies = [
  ["Hosting", "Your site lives on GitHub Pages, which is free. No monthly hosting bill, ever."],
  ["Secure padlock", "Every site runs on https, so browsers show it as safe."],
  ["Google-ready", "We tell Google your site exists and send it a map of your pages."],
  ["Domain help", "If you buy your own .com or .co.zw, we connect it for you at no charge."],
  ["Fixes after launch", "If something we built doesn't work as agreed, we fix it free."]
];

/* Community: free sites for schools, churches, NGOs and youth groups */
const community = { price: "Free", text: "A one-page website for schools, churches, NGOs and youth or community groups. Mobile friendly, with a contact form. Limited places each month.", cta: "Apply", need: "Free community site", budget: "Free (community project)" };

/* Design work on its own: [what, price] */
const extras = [
  ["Logo, brand colours & fonts", "$60"],
  ["Flyer: print, square & status", "$20"],
  ["Business card & letterhead", "$25"],
  ["9 social media posts with captions", "$45"],
  ["Short video reel (15 to 30 s)", "$25"],
  ["Motion logo with sound", "$35"],
  ["Website care: monthly updates (optional)", "$20/month"]
];

/* Where people can find you. Leave url empty ("") to show "Coming soon". */
const socials = [
  { name: "Facebook", handle: "Mako II", url: "https://www.facebook.com/profile.php?id=61595311077231" },
  { name: "TikTok", handle: "@makoii.studio", url: "https://www.tiktok.com/@makoii.studio" },
  { name: "WhatsApp", handle: "Chat now", url: "https://wa.me/263774759835?text=" + encodeURIComponent("Hi Mako II! I found you on your website.") },
  { name: "X", handle: "@makoiistudio", url: "https://x.com/makoiistudio" }
];

/* VISITOR STATS
   Paste your Google Analytics 4 measurement ID here (it looks like "G-AB12CD34EF").
   While it's empty, no stats are collected. Visitors choose Allow or No thanks in the cookie notice:
   with No thanks, Google only gets anonymous visit counts with no cookies. */
const analyticsId = "G-7YH3NZVT0Q";

/* Live social feeds shown in the studio section */
const liveFeeds = {
  facebook: "https://www.facebook.com/profile.php?id=61595311077231",
  tiktok: "makoii.studio"
};

/* Studio videos (files in media/) */
const reels = [
  { file: "reel-what-if", title: "What if?", text: "The question every business starts with." },
  { file: "reel-myths", title: "3 website myths", text: "What keeps small businesses off Google." },
  { file: "reel-week", title: "What if to live, in a week", text: "How a site comes together in seven days." }
];

/* Tip carousel slides: images/carousel/slide-1.jpg to slide-7.jpg */
const tipSlides = [
  "5 things every small-business website needs",
  "1. Say what you do in the first line",
  "2. A WhatsApp button",
  "3. Real photos of your work",
  "4. Your prices, or from prices",
  "5. Made for phones first",
  "Missing one? Let's fix it. Sites from $40, paid once, no monthly fees."
];

const tenets = [
  ["Made for you", "Designed from a blank page around your business."],
  ["Fast everywhere", "Light pages that open quickly on any phone and any bundle."],
  ["Yours to keep", "You own your site and your domain. No lock-in."]
];

const faqs = [
  ["How long does a website take?", "Most sites go live in about 7 days once we have your words and photos. Shops with many products take 2 to 3 weeks."],
  ["Do I need to pay for hosting?", "No. We host sites on GitHub Pages, which is free. You only pay yearly for a custom domain if you want one (about $10 to $15 for a .com)."],
  ["How do I pay?", "50% to start and 50% at launch. We accept cash, EcoCash, InnBucks, bank transfer and international payments."],
  ["Where do we meet?", "Wherever you prefer. We can come to your shop or office, you can come to us, or we can meet over coffee somewhere neutral. If you're far away, a call or WhatsApp chat works just as well."],
  ["Can I message you on WhatsApp?", "Yes. Tap Chat on WhatsApp in the contact section and a chat with us opens straight away. You can also find us on Facebook (Mako II), TikTok (@makoii.studio) and X (@makoiistudio)."],
  ["Do you also design logos and flyers?", "Yes. We design logos, brand colours, flyers, posters and social media graphics, on their own or together with your website so everything matches."],
  ["Can I update the site myself?", "Yes. We show you how to change text, prices and photos. Or we can handle updates for you each month."],
  ["What if no plan fits me exactly?", "Choose Bespoke. Tell us what you really want, mixed from any plan, and we agree the work and a fixed price before we start. Add more and the price goes up, leave things out and it comes down."],
  ["What's free, and what costs extra?", "Hosting, the secure padlock, Google setup, help connecting your own domain and fixes after launch are free with every website. The only extra cost you might have is your own domain name, which you pay to the domain company each year."],
  ["Who qualifies for a free website?", "Schools, churches, NGOs and youth or community groups. Send an enquiry and choose Free community site."]
];

/* Starter messages for the contact form. They appear when a visitor picks a budget,
   so nobody has to write from zero. {needs} becomes what they ticked. */
const starters = {
  "Not sure yet": "Hi! I run [business name] in [town], and we [what you do]. I'd like help with my {needs}, but I'm not sure what it should cost. Could you suggest what would suit me best?",
  "Free (community project)": "Hi! I'm writing for [school / church / group name] in [town]. We help [who you serve], and we'd love a free one-page website so people can find us and get in touch.",
  "Under $50": "Hi! I run [business name] in [town]. I'd like a simple three-page {needs} that says what we do and lets customers reach us on WhatsApp.",
  "$50 to $100": "Hi! I run [business name] in [town]. I'd like a {needs} with a gallery of our work and a map, so customers can see what we do and find us.",
  "$100 to $200": "Hi! I run [business name] in [town]. We need a professional {needs} with a few pages: about us, our services, photos and contact. I want customers to trust us and find us on Google.",
  "$200 to $300": "Hi! I run [business name] in [town]. We're ready for the whole look: {needs}, logo, cards and social posts, all made to match. I want it to feel like us.",
  "$300+": "Hi! I run [business name]. We'd like {needs} where customers can [see our products / order online / pay], with everything made to match our brand.",
  "Bespoke / let's talk": "Hi! I run [business name] in [town]. I'd like a blend that fits us: [what you want, e.g. a three-page site plus a logo]. Can we talk it through and agree a price?"
};
const planBudget = Object.fromEntries([...plans.map(p => [p.name, p.budget]), ["Bespoke", bespoke.budget], ["Community", community.budget]]);
const needWords = { "Website": "website", "Logo / brand": "logo", "Flyers / graphics": "flyers and graphics", "Online shop": "online shop", "Redesign": "website redesign", "Free community site": "community website" };

const needs = ["Website", "Logo / brand", "Flyers / graphics", "Online shop", "Redesign", "Free community site"];

/* =====================================================================
   You don't need to edit below this line.
   ===================================================================== */
{
  const $ = id => document.getElementById(id);

  /* ---------- Illustrations used inside the mini websites ---------- */
  const art = {
    bread: t => `<svg viewBox="0 0 200 150"><rect width="200" height="150" fill="${t.ac}"/><circle cx="160" cy="34" r="18" fill="#ffd8a8"/>
      <ellipse cx="100" cy="112" rx="78" ry="16" fill="#00000022"/>
      <path d="M38 108c0-34 28-52 62-52s62 18 62 52z" fill="#f7c58b"/><path d="M38 108c0-34 28-52 62-52s62 18 62 52z" fill="none" stroke="#3b1d0c" stroke-width="3"/>
      <path d="M70 72l10 14M95 64l8 16M122 68l6 16" stroke="#3b1d0c" stroke-width="3" stroke-linecap="round"/></svg>`,
    photos: t => `<svg viewBox="0 0 200 150"><rect width="200" height="150" fill="#1b1b1d"/>
      <rect x="6" y="6" width="116" height="138" fill="#4b4f58"/><circle cx="92" cy="40" r="14" fill="#e9e3d6"/><path d="M6 144l50-62 30 36 20-22 16 18v30z" fill="#23252b"/>
      <rect x="128" y="6" width="66" height="66" fill="#8c7a6b"/><circle cx="161" cy="34" r="12" fill="#2b2520"/><path d="M140 72c4-16 12-22 21-22s17 6 21 22z" fill="#2b2520"/>
      <rect x="128" y="78" width="66" height="66" fill="#c9c2b6"/><path d="M128 144l22-30 16 18 8-8 20 20z" fill="#6c665c"/></svg>`,
    weave: t => `<svg viewBox="0 0 200 150"><rect width="200" height="150" fill="#17140c"/>
      <g fill="none" stroke-width="7"><circle cx="100" cy="76" r="58" stroke="#c8892c"/><circle cx="100" cy="76" r="44" stroke="#f7c948"/><circle cx="100" cy="76" r="30" stroke="#c8892c"/><circle cx="100" cy="76" r="16" stroke="#e85d2a"/></g>
      <path d="M42 76l14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14" fill="none" stroke="#17140c" stroke-width="5"/></svg>`,
    sun: t => `<svg viewBox="0 0 200 150"><rect width="200" height="150" fill="${t.ac}"/><circle cx="100" cy="150" r="70" fill="#ffd23f"/>
      <g fill="#0b2550"><circle cx="58" cy="86" r="11"/><path d="M40 150c0-30 8-48 18-48s18 18 18 48z"/><circle cx="100" cy="70" r="13"/><path d="M80 150c0-36 9-56 20-56s20 20 20 56z"/><circle cx="142" cy="86" r="11"/><path d="M124 150c0-30 8-48 18-48s18 18 18 48z"/></g></svg>`,
    peaks: t => `<svg viewBox="0 0 200 150"><rect width="200" height="150" fill="#cfe0d4"/><circle cx="150" cy="36" r="14" fill="${t.ac}"/>
      <path d="M0 150l56-96 30 46 28-36 86 86z" fill="#4f7a5f"/><path d="M0 150l40-46 36 46z" fill="#1e3a2b"/><path d="M90 150l50-60 60 60z" fill="#2c5240"/>
      <path d="M56 54l-10 17 10-5 10 6z" fill="#fff"/></svg>`
  };

  const fonts = { serif: "'Fraunces', Georgia, serif", display: "'Syne', sans-serif", sans: "'Inter', sans-serif" };

  /* A small but real-looking website, used in the hero and the work reel */
  const miniSite = p => {
    const t = p.theme;
    return `<div class="site" style="--bg:${t.bg};--fg:${t.fg};--ac:${t.ac};--ff:${fonts[t.font]}">
      <div class="s-nav"><b class="s-logo">${p.name}</b>${p.nav.map(n => `<span>${n}</span>`).join("")}</div>
      <div class="s-hero">
        <div class="s-copy"><h4>${p.headline}</h4><p>${p.sub}</p><i class="s-btn">${p.cta}</i></div>
        <div class="s-art">${art[p.art](t)}</div>
      </div>
      <div class="s-cards">${p.cards.map(c => `<div><b>${c[0]}</b><small>${c[1]}</small></div>`).join("")}</div>
    </div>`;
  };

  /* ---------- Hero compare slider ---------- */
  // Hero: a real site we built (Sparkle & Shine), with its wireframe drawn on the same layout
  $("siteDone").innerHTML = '<img src="images/sparkle-home.jpg" width="790" height="502" alt="The finished Sparkle &amp; Shine home page: A cleaner home, a happier you, with a Book on WhatsApp button and a photo of a relaxed client">';
  $("siteWire").innerHTML = "<svg viewBox=\"0 0 790 502\" preserveAspectRatio=\"none\" class=\"wf\"><rect class=\"bg\" width=\"790\" height=\"502\"/><line x1=\"0\" y1=\"56\" x2=\"790\" y2=\"56\" class=\"l\"/><rect class=\"d\" x=\"22\" y=\"12\" width=\"130\" height=\"32\" rx=\"6\"/><rect x=\"205\" y=\"24\" width=\"24\" height=\"8\" rx=\"4\"/><rect x=\"266\" y=\"24\" width=\"34\" height=\"8\" rx=\"4\"/><rect x=\"338\" y=\"24\" width=\"36\" height=\"8\" rx=\"4\"/><rect x=\"411\" y=\"24\" width=\"52\" height=\"8\" rx=\"4\"/><rect x=\"501\" y=\"24\" width=\"32\" height=\"8\" rx=\"4\"/><rect class=\"d\" x=\"671\" y=\"13\" width=\"97\" height=\"29\" rx=\"4\"/><rect x=\"48\" y=\"127\" width=\"169\" height=\"7\" rx=\"3\"/><rect x=\"48\" y=\"158\" width=\"378\" height=\"38\" rx=\"8\"/><rect x=\"48\" y=\"204\" width=\"265\" height=\"38\" rx=\"8\"/><rect x=\"48\" y=\"259\" width=\"408\" height=\"8\" rx=\"4\"/><rect x=\"48\" y=\"275\" width=\"408\" height=\"8\" rx=\"4\"/><rect x=\"48\" y=\"291\" width=\"56\" height=\"8\" rx=\"4\"/><rect class=\"d\" x=\"48\" y=\"327\" width=\"133\" height=\"28\" rx=\"14\"/><rect class=\"d\" x=\"188\" y=\"327\" width=\"145\" height=\"28\" rx=\"14\"/><rect class=\"d\" x=\"532\" y=\"107\" width=\"258\" height=\"258\" rx=\"14\"/><path class=\"l\" d=\"M532 107L790 365M790 107L532 365\"/><line x1=\"0\" y1=\"426\" x2=\"790\" y2=\"426\" class=\"l\"/><circle class=\"d\" cx=\"53\" cy=\"463\" r=\"5\"/><rect x=\"65\" y=\"458\" width=\"150\" height=\"9\" rx=\"4\"/><rect x=\"65\" y=\"475\" width=\"118\" height=\"6\" rx=\"3\"/><circle class=\"d\" cx=\"293\" cy=\"463\" r=\"5\"/><rect x=\"305\" y=\"458\" width=\"150\" height=\"9\" rx=\"4\"/><rect x=\"305\" y=\"475\" width=\"118\" height=\"6\" rx=\"3\"/><circle class=\"d\" cx=\"532\" cy=\"463\" r=\"5\"/><rect x=\"544\" y=\"458\" width=\"150\" height=\"9\" rx=\"4\"/><rect x=\"544\" y=\"475\" width=\"118\" height=\"6\" rx=\"3\"/></svg>";
  const compare = $("compare"), slider = $("slider");
  const setX = v => compare.style.setProperty("--x", v + "%");
  slider.addEventListener("input", () => { setX(slider.value); compare.classList.add("touched"); });
  // A gentle intro sweep so visitors notice it can move
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let t0 = null;
    const sweep = ts => {
      if (compare.classList.contains("touched")) return;
      t0 ??= ts;
      const k = Math.min((ts - t0) / 2400, 1);
      const v = 50 + 34 * Math.sin(k * Math.PI * 2) * (1 - k);
      setX(v); slider.value = v;
      if (k < 1) requestAnimationFrame(sweep);
    };
    setTimeout(() => requestAnimationFrame(sweep), 700);
  }

  /* ---------- Case study ---------- */
  $("moves").innerHTML = caseMoves.map(m => `<li class="rv"><b>${m[0]}</b>${m[1]}</li>`).join("");
  $("ownMoves").innerHTML = ownMoves.map(m => `<li class="rv"><b>${m[0]}</b>${m[1]}</li>`).join("");

  /* ---------- Hero sky: a constellation that draws itself and follows the pointer ---------- */
  const sky = $("sky");
  const stars = [[47,15],[55,11.5],[63,15.5],[71,12],[79,16],[87,12.5],[96,15.5],[60,93],[72,86],[84,94],[95,84]];
  const edges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[7,8],[8,9],[9,10]];
  const drawSky = () => {
    const { width: w, height: h } = sky.getBoundingClientRect();
    if (!w) return;
    const P = stars.map(([x, y]) => [x / 100 * w, y / 100 * h]);
    sky.setAttribute("viewBox", `0 0 ${w} ${h}`);
    sky.innerHTML = `<g class="lines">${edges.map(([a, b], i) => `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" pathLength="1" style="--d:${i * 90}ms"/>`).join("")}</g>
      <g class="stars">${P.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i % 4 ? 2.4 : 3.4}" style="--d:${i * 60}ms"/>`).join("")}</g>`;
  };
  const skyRO = new ResizeObserver(drawSky); skyRO.observe(sky);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $("top").addEventListener("pointermove", e => {
      const r = e.currentTarget.getBoundingClientRect();
      sky.style.transform = `translate(${(e.clientX - r.left) / r.width * -14 + 7}px, ${(e.clientY - r.top) / r.height * -10 + 5}px)`;
    });
  }

  /* ---------- Ticker ---------- */
  const tick = tickerWords.map(w => `<span>${w}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/></svg>`).join("");
  $("track").innerHTML = tick + tick;

  /* ---------- Work reel ---------- */
  $("reel").innerHTML = projects.map((p, i) => `
    <article class="slide" aria-label="${p.name}, project ${i + 1} of ${projects.length}">
      <div class="browser"><div class="chrome"><i></i><i></i><i></i><span>${p.url}</span></div>${miniSite(p)}</div>
      <div class="pinfo">
        <p class="kind">${p.kind}</p>
        <h3>${p.name}</h3>
        <p>${p.did}</p>
      </div>
    </article>`).join("");
  const reel = $("reel");
  const slideW = () => reel.querySelector(".slide").getBoundingClientRect().width + 24;
  $("prev").addEventListener("click", () => reel.scrollBy({ left: -slideW(), behavior: "smooth" }));
  $("next").addEventListener("click", () => reel.scrollBy({ left: slideW(), behavior: "smooth" }));
  reel.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); reel.scrollBy({ left: slideW(), behavior: "smooth" }); }
    if (e.key === "ArrowLeft") { e.preventDefault(); reel.scrollBy({ left: -slideW(), behavior: "smooth" }); }
  });

  /* ---------- Services ---------- */
  $("svc").innerHTML = services.map(s => `
    <li class="rv">
      <h3>${s.title}</h3>
      <p>${s.text}</p>
      <ul class="tags">${s.tags.map(t => `<li>${t}</li>`).join("")}</ul>
    </li>`).join("");

  /* ---------- Process: four dots joined by a line ---------- */
  $("steps").innerHTML = steps.map(s => `
    <li class="rv">
      <span class="pdot"></span>
      <h3>${s.title}</h3>
      <p>${s.text}</p>
      <div class="week" aria-label="Day ${s.from}${s.to > s.from ? " to " + s.to : ""} of 7">
        ${Array.from({ length: 7 }, (_, d) => `<i class="${d + 1 >= s.from && d + 1 <= s.to ? "on" : ""}"></i>`).join("")}
        <span>${s.from === s.to ? "Day " + s.from : "Days " + s.from + " to " + s.to}</span>
      </div>
    </li>`).join("");
  const pathSvg = $("pathSvg"), pathBox = pathSvg.parentElement;
  const drawPath = () => {
    const b = pathBox.getBoundingClientRect();
    const pts = [...document.querySelectorAll(".pdot")].map(d => {
      const r = d.getBoundingClientRect();
      return [r.left + r.width / 2 - b.left, r.top + r.height / 2 - b.top];
    });
    pathSvg.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
    pathSvg.innerHTML = `<polyline points="${pts.map(p => p.join(",")).join(" ")}" pathLength="1"/>`;
  };
  const pathRO = new ResizeObserver(drawPath); pathRO.observe(pathBox);
  const pathIO = new IntersectionObserver(e => { if (e[0].isIntersecting) { pathBox.classList.add("drawn"); pathIO.disconnect(); } }, { threshold: .3 });
  pathIO.observe(pathBox);

  /* ---------- Pricing ---------- */
  const yesIc = '<svg class="ic yes" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const noIc = '<svg class="ic no" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>';
  $("freebies").innerHTML = freebies.map(f => `<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join("");
  $("plans").innerHTML = plans.map(p => `
    <article class="plan rv${p.style ? " " + p.style : ""}" id="plan-${p.id}">
      ${p.tag ? `<span class="pop">${p.tag}</span>` : ""}
      <h3>${p.name}</h3>
      <p class="price">${p.price}</p>
      <p class="per">${p.per}</p>
      <p class="who">${p.who}</p>
      <ul>${p.items.map(i => `<li>${i[0]}</li>`).join("")}</ul>
      <div class="gift"><b>Free with this plan</b><ul>${p.free.map(f => `<li>${f}</li>`).join("")}</ul></div>
      <details class="exact">
        <summary>What exactly do I get?</summary>
        <dl>${p.items.filter(i => i[1]).map(i => `<dt>${i[0]}</dt><dd>${i[1]}</dd>`).join("")}</dl>
      </details>
      <a class="btn ${p.style === "best" ? "black" : p.style === "full" ? "red" : "line"}" href="#contact" data-need="${p.need}" data-plan="${p.name}">${p.cta}</a>
    </article>`).join("");

  $("besTitle").innerHTML = bespoke.title;
  $("besText").textContent = bespoke.text;
  $("besPoints").innerHTML = bespoke.points.map(x => `<li>${x}</li>`).join("");
  const besCta = $("besCta"); besCta.innerHTML = `${bespoke.cta} <span aria-hidden="true">→</span>`; besCta.dataset.need = bespoke.need;
  $("commText").textContent = community.text;
  const commCta = $("commCta"); commCta.textContent = community.cta; commCta.dataset.need = community.need;

  // Comparison table: rows where every plan is the same are marked, so "only differences" can hide them
  const cell = v => v === true ? `${yesIc}<span class="sr">Included</span>` : v === false ? `${noIc}<span class="sr">Not included</span>` : `<span class="val">${v}</span>`;
  $("cmpTable").innerHTML = `
    <caption class="sr">What each plan includes</caption>
    <thead><tr><th scope="col">What you get</th>${plans.map(p => `<th scope="col"${p.style === "best" ? ' class="hl"' : ""}><span>${p.name}</span><b>${p.price}</b></th>`).join("")}</tr></thead>
    <tbody>${comparison.map(([label, vals]) => `
      <tr${vals.every(v => v === vals[0]) ? ' class="same"' : ""}><th scope="row">${label}</th>${vals.map((v, i) => `<td${plans[i].style === "best" ? ' class="hl"' : ""}>${cell(v)}</td>`).join("")}</tr>`).join("")}
    </tbody>
    <tfoot><tr><th scope="row"></th>${plans.map(p => `<td><a class="mini" href="#contact" data-need="${p.need}" data-plan="${p.name}">Choose</a></td>`).join("")}</tr></tfoot>`;
  $("onlyDiff").addEventListener("change", e => $("cmpTable").classList.toggle("diffs", e.target.checked));

  $("extras").innerHTML = extras.map(x => `<li><span>${x[0]}</span><b>${x[1]}</b></li>`).join("");

  /* ---------- Socials ---------- */
  const icons = {
    Facebook: '<path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z"/>',
    TikTok: '<path d="M16.6 3h-3.4v12.6a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.3a6.4 6.4 0 1 0 5.4 6.3V9.4a8 8 0 0 0 4.4 1.3V7.3a4.6 4.6 0 0 1-4.4-4.3z"/>',
    WhatsApp: '<path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5zm0 17.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A7.7 7.7 0 1 1 12 19.7zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-3.1-2.7c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.6-.3z"/>',
    X: '<path d="M17.8 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.4L1.9 3h6.4l4.4 5.9L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/>'
  };
  const socialItem = s => {
    const ic = `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[s.name] || ""}</svg>`;
    return s.url
      ? `<li><a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}: ${s.handle}">${ic}<span><b>${s.name}</b><small>${s.handle}</small></span></a></li>`
      : `<li><span class="off" aria-label="${s.name}: coming soon">${ic}<span><b>${s.name}</b><small>${s.handle}</small></span></span></li>`;
  };
  ["follow", "footSocials"].forEach(id => { $(id).innerHTML = socials.map(socialItem).join(""); });
  $("contactSocials").innerHTML = socials.filter(s => s.name !== "WhatsApp").map(socialItem).join("");
  const wa = socials.find(s => s.name === "WhatsApp");
  if (wa && wa.url) $("waLink").href = wa.url;
  else $("waLink").closest("li").remove();
  const check = $("checkLink");
  if (wa && wa.url) { check.href = wa.url.split("?")[0] + "?text=" + encodeURIComponent("Hi Mako II! Please do a free 5-point check of my website: "); check.target = "_blank"; check.rel = "noopener"; }

  /* ---------- Studio videos: play muted while on screen, tap for sound ---------- */
  $("reels").innerHTML = reels.map(r => `
    <figure class="phone rv">
      <div class="screen">
        <video class="autoplay" src="media/${r.file}.mp4" poster="media/${r.file}.jpg" muted loop playsinline preload="none" aria-label="${r.title}"></video>
        <button class="sound" type="button" aria-label="Play ${r.title} with sound">Sound</button>
      </div>
      <figcaption><b>${r.title}</b>${r.text}</figcaption>
    </figure>`).join("");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vids = [...document.querySelectorAll("video.autoplay")];
  const vIO = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting && !still) { v.preload = "auto"; v.play().catch(() => {}); }
    else if (!e.isIntersecting) { v.pause(); if (!v.muted) { v.muted = true; v.parentElement.classList.remove("loud"); } }
  }), { threshold: .45 });
  vids.forEach(v => vIO.observe(v));
  document.addEventListener("click", e => {
    const b = e.target.closest(".sound"); if (!b) return;
    const v = b.parentElement.querySelector("video");
    const on = v.muted;
    vids.forEach(o => { o.muted = true; o.parentElement.classList.remove("loud"); });
    if (on) { v.muted = false; v.currentTime = 0; v.play().catch(() => {}); b.parentElement.classList.add("loud"); }
  });

  /* ---------- Tips carousel ---------- */
  const rail = $("tiprail");
  rail.innerHTML = tipSlides.map((t, i) => `<img src="images/carousel/slide-${i + 1}.jpg" alt="${t}" width="720" height="900" loading="lazy">`).join("");
  const tipW = () => rail.querySelector("img").getBoundingClientRect().width + 16;
  $("tprev").addEventListener("click", () => rail.scrollBy({ left: -tipW(), behavior: "smooth" }));
  $("tnext").addEventListener("click", () => rail.scrollBy({ left: tipW(), behavior: "smooth" }));

  /* ---------- About, FAQ ---------- */
  $("tenets").innerHTML = tenets.map(t => `<li><b>${t[0]}</b>${t[1]}</li>`).join("");
  $("faqs").innerHTML = faqs.map(f => `<details class="rv"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("");

  /* ---------- Contact form ---------- */
  $("chips").innerHTML = needs.map((n, i) => `
    <label class="chip"><input type="checkbox" name="needs" value="${n}" id="need${i}"><span>${n}</span></label>`).join("");

  /* Starter message: a live suggestion that rewrites itself whenever the visitor changes
     their name, what they need or their budget. Anything they type into a [bracket] is kept.
     If they rewrite the message freely, it stops changing and offers to bring the suggestion back. */
  const msg = $("msg"), hint = $("hint");
  let shown = "", tpl = "", live = true, filled = {};
  const esc = t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const buildTpl = () => {
    const words = [...document.querySelectorAll('#chips input:checked')].map(c => needWords[c.value] || c.value.toLowerCase());
    const list = words.length > 1 ? words.slice(0, -1).join(", ") + " and " + words.at(-1) : (words[0] || "website");
    const name = $("name").value.trim().split(/\s+/)[0];
    return (starters[$("budget").value] || starters["Not sure yet"]).replace("{needs}", list)
      .replace(/^Hi! /, name ? `Hi, I'm ${name}! ` : "Hi! ");
  };
  const render = t => t.replace(/\[([^\]]+)\]/g, (m, k) => filled[k] || m);
  const setHint = () => {
    hint.hidden = !shown && live;
    hint.innerHTML = live
      ? "We started it for you, and it updates as you fill in the form. Replace each [bracket] with your details."
      : 'You\'re writing your own message. <button type="button" id="again">Use the suggestion again</button>';
    $("again")?.addEventListener("click", () => { live = true; refresh(true); msg.focus(); });
  };
  const refresh = (force) => {
    if (!live && !force) return;
    tpl = buildTpl(); shown = render(tpl); msg.value = shown; setHint();
  };
  // Read what the visitor typed into each [bracket], so the next rewrite keeps it
  msg.addEventListener("input", () => {
    if (!tpl) { live = !msg.value.trim(); return; }
    const parts = tpl.split(/(\[[^\]]+\])/), keys = [];
    const re = new RegExp("^" + parts.map(p => /^\[.*\]$/.test(p) ? (keys.push(p.slice(1, -1)), "([\\s\\S]*?)") : esc(p)).join("") + "$");
    const m = msg.value.match(re);
    if (m) { keys.forEach((k, i) => { const val = m[i + 1].trim(); if (val && val !== `[${k}]`) filled[k] = val; else delete filled[k]; }); live = true; }
    else live = false;
    shown = msg.value; setHint();
  });
  $("budget").addEventListener("change", () => refresh());
  $("chips").addEventListener("change", () => refresh());
  $("name").addEventListener("input", () => { if (tpl) refresh(); });
  // Clicking into the message selects the first [bracket] still to fill, ready to type over
  msg.addEventListener("focus", () => setTimeout(() => {
    const i = msg.value.indexOf("["), j = msg.value.indexOf("]", i);
    if (i > -1 && j > i) msg.setSelectionRange(i, j + 1);
  }, 0));
  msg.addEventListener("keydown", e => {
    if (e.key !== "Tab" || e.shiftKey) return;
    const i = msg.value.indexOf("[", msg.selectionEnd), j = msg.value.indexOf("]", i);
    if (i > -1 && j > i) { e.preventDefault(); msg.setSelectionRange(i, j + 1); }
  });

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-need]");
    if (!b) return;
    document.querySelectorAll('#chips input').forEach(c => { c.checked = c.value === b.dataset.need; });
    if (planBudget[b.dataset.plan]) $("budget").value = planBudget[b.dataset.plan];
    refresh();
  });

  const form = $("form"), status = $("status");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const v = id => $(id).value.trim();
    const digits = x => x.replace(/\D/g, "");
    // Zimbabwe numbers: 0 + 9 digits, or 263 + 9 digits (landlines can be a digit or two shorter)
    const zw = x => { let d = digits(x); if (d.startsWith("00")) d = d.slice(2); if (d.startsWith("0")) d = "263" + d.slice(1); return /^263\d{7,9}$/.test(d) ? d : ""; };
    const intl = x => { let d = digits(x); if (d.startsWith("00")) d = d.slice(2); if (d.startsWith("0")) d = "263" + d.slice(1); return /^\d{8,15}$/.test(d) ? d : ""; };
    let problem = "";
    if (!v("email") && !v("wa") && !v("call")) problem = "Please give us at least one way to reach you: email, WhatsApp, or a Zimbabwe number for calls or texts.";
    else if (v("email") && !$("email").checkValidity()) problem = "That email address doesn't look right. Please check it.";
    else if (v("wa") && !intl(v("wa"))) problem = "That WhatsApp number doesn't look right. Include the country code, e.g. +263 77 123 4567.";
    else if (v("call") && !zw(v("call"))) problem = "Calls and texts are for Zimbabwe lines only, e.g. 077 123 4567 or +263 77 123 4567. For other countries, use WhatsApp or email.";
    if (problem) {
      status.textContent = problem; status.className = "warn";
      (v("email") && !$("email").checkValidity() ? $("email") : v("wa") && !intl(v("wa")) ? $("wa") : v("call") && !zw(v("call")) ? $("call") : $("email")).focus();
      return;
    }
    if (!form.checkValidity()) {
      status.textContent = "Please add your name and a short message.";
      status.className = "warn";
      form.querySelector(":invalid")?.focus();
      return;
    }
    const picked = [...form.querySelectorAll('#chips input:checked')].map(c => c.value).join(", ") || "Not sure yet";
    const mailtoFallback = () => {
      // Only used if the visitor chooses it after a failed send: opens their email app with everything filled in
      const body = `Hi Mako II,\n\n${$("msg").value}\n\nWhat I need: ${picked}\nBudget: ${$("budget").value}\n\n${$("name").value}\nEmail: ${v("email") || "-"}\nWhatsApp: ${v("wa") || "-"}\nCalls/texts: ${v("call") || "-"}`;
      location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent("Website enquiry from " + $("name").value)}&body=${encodeURIComponent(body)}`;
    };
    // What the enquiry email looks like in Gmail: fields appear in this order
    const enquiry = () => {
      const name = v("name"), email = v("email"), wa = intl(v("wa")), call = zw(v("call"));
      const ways = [];
      if (email) ways.push(`press Reply in Gmail to email ${name}`);
      if (wa) ways.push(`chat on WhatsApp: https://wa.me/${wa}`);
      if (call) ways.push(`call or text +${call}`);
      const data = {
        access_key: form.access_key.value,
        subject: `New enquiry: ${name} · ${picked} · ${$("budget").value}`,
        from_name: "Mako II website",
        "1. Client": name,
        "2. Email": email || "Not given",
        "3. WhatsApp": wa ? "+" + wa : "Not given",
        "4. Calls or texts (Zimbabwe)": call ? "+" + call : "Not given",
        "5. What they need": picked,
        "6. Budget": $("budget").value,
        "7. Their message": v("msg"),
        "8. How to reply": ways.join(", or ") + "."
      };
      if (email) data.replyto = email;
      return data;
    };
    if (form.botcheck.checked) return;               // a bot filled the hidden box
    if (form.dataset.sending) return;                // already sending: a double tap must not send twice
    form.dataset.sending = "1";
    const sendBtn = form.querySelector('[type="submit"]');
    if (sendBtn) sendBtn.disabled = true;
    status.textContent = "Sending…"; status.className = "";
    try {
      const r = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(enquiry())
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.success === false) throw new Error(j.message || "failed");
      track("generate_lead", { budget: $("budget").value, needs: picked });
      form.reset(); shown = ""; tpl = ""; live = true; filled = {}; hint.hidden = true;
      status.textContent = "Thank you! Your enquiry is in. We'll reply within one working day.";
      status.className = "ok";
    } catch {
      // Never open the visitor's email app by surprise: explain, keep their message, offer choices
      status.innerHTML = 'Sorry, your message didn\'t go through. Your words are still here, so please press Send again in a moment. ' +
        'If it keeps failing, you can <a href="#" id="viaMail">send it by email instead</a>.';
      status.className = "warn";
      $("viaMail").addEventListener("click", ev => { ev.preventDefault(); mailtoFallback(); });
    } finally {
      delete form.dataset.sending;
      if (sendBtn) sendBtn.disabled = false;
    }
  });

  /* ---------- Visitor stats, cookie choice and live social feeds ---------- */
  const CHOICE = "mako-cookies";              // "yes" or "no", remembered on this device
  const getChoice = () => { try { return localStorage.getItem(CHOICE); } catch { return null; } };
  const setChoice = v => { try { localStorage.setItem(CHOICE, v); } catch {} };
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  // Key actions also go to the cookieless counter (GoatCounter), so they are counted for every visitor
  const COUNT_ALL = { generate_lead: 1, contact_whatsapp: 1, contact_email: 1, select_plan: 1, social_click: 1 };
  const track = (name, params = {}) => {
    if (analyticsId) gtag("event", name, params);
    if (COUNT_ALL[name] && window.goatcounter && window.goatcounter.count) {
      const detail = params.plan || params.network || params.place || "";
      try { window.goatcounter.count({ path: name + (detail ? "-" + String(detail).toLowerCase().replace(/[^a-z0-9]+/g, "-") : ""), title: name, event: true }); } catch {}
    }
  };
  if (analyticsId) {
    // Consent mode: nothing is stored until the visitor allows it. No ads features at all.
    gtag("consent", "default", { analytics_storage: getChoice() === "yes" ? "granted" : "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    gtag("set", "ads_data_redaction", true);
    gtag("js", new Date());
    // Where visitors came from. Links tagged with utm_source win; otherwise Facebook and TikTok's
    // in-app browsers often hide the referrer, so read their click IDs to name the source.
    const qs = new URLSearchParams(location.search), ref = document.referrer;
    let from = null;
    if (!qs.has("utm_source")) {
      if (qs.has("fbclid") || /(^|\.)(facebook\.com|fb\.me|fb\.com)\//.test(ref.replace(/^https?:\/\//, ""))) from = "facebook";
      else if (qs.has("ttclid") || /tiktok\.com/.test(ref)) from = "tiktok";
      else if (/\/\/(t\.co|x\.com|twitter\.com)\//.test(ref)) from = "x";
      else if (/whatsapp\.com|wa\.me/.test(ref)) from = "whatsapp";
    }
    gtag("config", analyticsId, Object.assign({ allow_google_signals: false },
      from ? { campaign_source: from, campaign_medium: from === "whatsapp" ? "referral" : "social" } : {}));
    const g = document.createElement("script"); g.async = true; g.src = "https://www.googletagmanager.com/gtag/js?id=" + analyticsId;
    document.head.appendChild(g);
  }

  const loaded = {};
  const loadFeed = kind => {
    if (loaded[kind]) return; loaded[kind] = true;
    if (kind === "facebook") {
      const slot = $("fbSlot"), w = Math.max(180, Math.min(500, Math.floor(slot.clientWidth)));
      slot.innerHTML = `<iframe title="Latest posts from Mako II on Facebook" loading="lazy" width="${w}" height="640" style="border:0" allow="encrypted-media; clipboard-write"
        src="https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(liveFeeds.facebook)}&tabs=timeline&width=${w}&height=640&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false"></iframe>`;
    } else {
      $("ttSlot").innerHTML = `<blockquote class="tiktok-embed" cite="https://www.tiktok.com/@${liveFeeds.tiktok}" data-unique-id="${liveFeeds.tiktok}" data-embed-type="creator" style="max-width:780px;min-width:288px;margin:0">
        <section><a target="_blank" rel="noopener" href="https://www.tiktok.com/@${liveFeeds.tiktok}?refer=creator_embed">@${liveFeeds.tiktok} on TikTok</a></section></blockquote>`;
      const t = document.createElement("script"); t.async = true; t.src = "https://www.tiktok.com/embed.js"; document.body.appendChild(t);
    }
    track("social_feed_view", { network: kind });
  };
  // Feeds load when they scroll into view if the visitor allowed cookies, or when they tap the button
  const feedIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && getChoice() === "yes") { loadFeed(e.target.dataset.feed); feedIO.unobserve(e.target); }
  }), { rootMargin: "300px" });
  document.querySelectorAll(".feed").forEach(f => feedIO.observe(f));
  document.addEventListener("click", e => { const b = e.target.closest("[data-load]"); if (b) loadFeed(b.dataset.load); });

  const consent = $("consent");
  const decide = v => {
    setChoice(v); consent.hidden = true;
    if (analyticsId) gtag("consent", "update", { analytics_storage: v === "yes" ? "granted" : "denied" });
    if (v === "yes") document.querySelectorAll(".feed").forEach(f => { if (f.getBoundingClientRect().top < innerHeight + 300) loadFeed(f.dataset.feed); });
  };
  $("cYes").addEventListener("click", () => decide("yes"));
  $("cNo").addEventListener("click", () => decide("no"));
  $("cookieSettings").addEventListener("click", () => { consent.hidden = false; $("cYes").focus(); });
  if (!getChoice()) setTimeout(() => { consent.hidden = false; }, 1200);

  // What visitors do, so you can see what works: plan picks, WhatsApp taps, social clicks, videos, sections seen
  document.addEventListener("click", e => {
    const a = e.target.closest("a, button"); if (!a) return;
    if (a.dataset.plan) track("select_plan", { plan: a.dataset.plan, place: a.classList.contains("mini") ? "table" : "card" });
    const href = a.getAttribute("href") || "";
    if (href.includes("wa.me")) track("contact_whatsapp", { place: a.closest("section, footer")?.id || "footer" });
    else if (/facebook\.com|tiktok\.com|x\.com/.test(href)) track("social_click", { network: href.includes("facebook") ? "Facebook" : href.includes("tiktok") ? "TikTok" : "X" });
    else if (href.startsWith("mailto:")) track("contact_email");
  });
  document.querySelectorAll("details.exact").forEach(d => d.addEventListener("toggle", () => {
    if (d.open) track("plan_details", { plan: d.closest(".plan").querySelector("h3").textContent });
  }));
  $("onlyDiff").addEventListener("change", e => track("compare_differences", { on: e.target.checked }));
  document.querySelectorAll("video").forEach(v => v.addEventListener("volumechange", () => { if (!v.muted) track("video_sound_on", { video: v.getAttribute("aria-label") }); }));
  const secIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { track("section_view", { section: e.target.id }); secIO.unobserve(e.target); }
  }), { threshold: .35 });
  document.querySelectorAll("main section[id]").forEach(sec => secIO.observe(sec));

  /* ---------- Navigation ---------- */
  const nav = $("nav"), menu = $("menu"), links = $("links");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 20);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", e => {
    if (e.target.tagName === "A") { nav.classList.remove("open"); menu.setAttribute("aria-expanded", false); }
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".rv, .sec h2").forEach(el => { el.classList.add("rv"); io.observe(el); });

  $("year").textContent = new Date().getFullYear();
}
