/* global window */
/* Capabilities — content. Three pillars. Catalog of services. Evidence. */

const BW_CAPABILITIES = {
  hero: {
    eyebrow: "Capabilities",
    title: "Three practices.",
    titleItalic: "One story arc.",
    standfirst: "Brand alone gets nods. Pipeline alone gets discounted. We build them as one system — so the story earns belief and the belief turns into qualified buyers.",
    facts: [
      { k: "Practices", v: "Brand · Demand · Lab" },
      { k: "Capabilities engaged on a typical retainer", v: "8 — 10" },
      { k: "Based", v: "Cleveland / Remote" },
      { k: "Pricing", v: "Retainer or project" },
    ],
  },

  pillars: [
    {
      n: "01",
      key: "Brand",
      title: "Story architecture",
      tag: "Brand",
      lede: "Positioning, identity, and messaging that hold up on a real sales call.",
      body: "We build positioning that ships. Brand foundation, identity systems, naming, voice & messaging — codified into the actual tools your team uses every day. Decks, one-pagers, sales playbooks, the website. Built to close, not to win awards.",
      services: [
        "Brand Foundation + Strategy",
        "Brand Identity",
        "Naming & Voice",
        "Messaging Architecture",
        "Sales Collateral Design",
        "Website Design + Development",
        { label: "Brand Agent", href: "brand-agent.html", note: "A team of AI specialists that knows your brand, built from your foundation." },
      ],
      // Shown by "+ N more services" under the list above: only services not already listed there.
      moreServices: ["Reputation & Review Management", "Pitch & Sales Decks"],
      example: { case: "O'Neil Digital Solutions", note: "Brand foundation, identity, sales collateral, website — across a near-decade engagement." },
      surface: "clay",
      objectImg: "assets/field-journal.png",
      objectCap: "Fig. A · Field journal",
    },
    {
      n: "02",
      key: "Demand",
      title: "Nurture & engagement",
      tag: "Demand",
      lede: "Nurture programs, lead scoring, and content that turn cold contacts into real conversations.",
      body: "We operate the engine. Lifecycle programs, lead scoring, nurture choreography, sales-enablement, and the content that actually fuels them — editorial, campaign, social, paid creative. HubSpot is under the hood for most of it.",
      services: [
        "Lifecycle & Nurture",
        "Email Programs",
        "Lead Scoring & Routing",
        "Content Programs",
        "Campaign & Social Content",
        "Sales Enablement",
        "Attribution & Reporting",
        "HubSpot Architecture",
      ],
      // Shown by "+ N more services" under the list above: only services not already listed there.
      moreServices: ["Thought Leadership & Editorial", "Short-Form Video", "Creator & Customer Stories", "Paid Social, Search & Creative", "Landing Page Optimization", "SEO & AI Search Visibility (AEO / GEO)"],
      example: { case: "AFIMAC", note: "Lifecycle engine for a long-cycle service — introducing CSTL to buyers who didn't know the category existed." },
      surface: "plum",
      objectImg: "assets/coffee-napkin-burg.png",
      objectCap: "Fig. B · Coffee & napkin",
    },
    {
      n: "03",
      key: "Lab",
      title: "Applied AI",
      tag: "Lab",
      lede: "Custom AI that plugs into your marketing team — trained on your voice, your data, and your deals.",
      body: "Desk-reps that triage inbound. Voice-trained content engines that don't sound like AI. Intent scoring trained on your actual won deals, not vibes. Custom internal tooling. We build for use, not for show — and we hand off ownership.",
      services: [
        "Inbound Triage Agents",
        "Voice-Cloned Content Engines",
        "Intent & Fit Scoring",
        "Custom Applications",
        "Lead Gen Tools",
        "AI Operations Playbooks",
        "Model Selection & Eval",
        { label: "Brand Agent extensions", href: "brand-agent.html#extend", note: "Additional platforms, role-specific variants, and integrations into your systems." },
      ],
      // Shown by "+ N more services" under the list above: only services not already listed there.
      moreServices: ["Internal AI Training", "Workflow Automation", "CRM Segmentation & Personalization", "AI-Assisted Research"],
      example: { case: "O'Neil — Communication Assessment", note: "An AI-powered assessment for health plans and financial services firms. Prospects rank their communication challenges and get a personalized executive report in minutes, and their answers go straight to O'Neil's sales team.", href: "case-oneil.html#tool-comms-audit" },
      surface: "forest",
      objectImg: "assets/brain.png",
      objectCap: "Fig. C · Cortex",
    },
  ],

  growthLoop: {
    eyebrow: "",
    title: "We work across",
    italic: "the whole loop.",
    after: "",
    standfirst: "Discover, Attract, Engage, Convert, Retain — the stages a modern buyer moves through on their way to becoming a customer, and staying one. Our three practices show up across the whole arc, not just the top of the funnel.",
    steps: [
      { n: "01", t: "Discover", sub: "Reach & Visibility" },
      { n: "02", t: "Attract",  sub: "Interest & Attention" },
      { n: "03", t: "Engage",   sub: "Trust & Relationships" },
      { n: "04", t: "Convert",  sub: "Leads & Sales" },
      { n: "05", t: "Retain",   sub: "Loyalty & Referrals" },
    ],
  },

  catalog: {
    eyebrow: "",
    title: "What you can hire us for.",
    note: "",
    columns: [
      {
        head: "Brand",
        items: [
          "Brand Foundation",
          "Brand Strategy",
          "Identity & Logo Systems",
          "Naming",
          "Voice & Messaging",
          "Reputation & Review Management",
          "Sales Collateral",
          "Website Design + Development",
          "Pitch & Sales Decks",
          { label: "Brand Agent", href: "brand-agent.html" },
        ],
      },
      {
        head: "Demand",
        items: [
          "Lifecycle & Email Programs",
          "Lead Nurture Campaigns",
          "Lead Scoring & Routing",
          "Thought Leadership & Editorial",
          "Social & Short-Form Video",
          "Creator & Customer Stories",
          "Paid Social, Search & Creative",
          "Landing Page Optimization",
          "SEO & AI Search Visibility (AEO / GEO)",
          "Sales Enablement",
          "Attribution & Reporting",
          "HubSpot & Campaign Operations",
        ],
      },
      {
        head: "Lab",
        items: [
          "Inbound Triage Agents",
          "Voice-Cloned Content",
          "Intent & Fit Scoring",
          "Custom Applications",
          "Lead Gen Tools",
          "AI Ops Playbooks",
          "Internal AI Training",
          "CRM Segmentation & Personalization",
          "Workflow Automation",
          "AI-Assisted Research",
          "Model Selection & Eval",
          { label: "Brand Agent extensions", href: "brand-agent.html#extend" },
        ],
      },
    ],
  },

  evidence: {
    eyebrow: "",
    title: "The outcomes.",
    italic: "A few numbers we can share.",
    stats: [
      { v: "3×", k: "Typical return on annual retainer", c: "clay" },
      { v: "+180%", k: "Qualified pipeline growth in year one", c: "plum" },
      { v: "10", k: "Capabilities typically engaged across a retainer", c: "forest" },
    ],
    // TODO: replace anonymized attribution with a real client quote + named attribution.
    pull: {
      quote: "They don't think like an agency. They think like a revenue team that happens to have exceptional conceptual thinkers, writers and designers.",
      attrib: "TODO — real client name + title",
    },
  },

  process: {
    eyebrow: "",
    title: "There's no formula. There's a discipline. We call it",
    italic: "GUIDE.",
    after: "",
    standfirst: "Lots of design and marketing firms tout a 'proprietary' process — as if a great brand falls out of a flowchart. It doesn't. Our approach is less about process and more about discipline. Recognizing that all great brands are built on solid foundations. Taking the time to unearth the story — asking the right questions and looking in unconventional places for answers.",
    steps: [
      { n: "01", letter: "G", t: "Gather", sub: "Brand Discovery", body: "We use traditional and unconventional methods to collect and distill information — and work to gain a deeper understanding of your company's culture, values, and marketable differences.", deliverables: ["Stakeholder interviews", "Customer & sales-call review", "Competitive audit", "Insight memo"] },
      { n: "02", letter: "U", t: "Understand", sub: "Brand Foundation", body: "We create a brand foundation that provides uniformity in the way your company interfaces with the target marketplace, and becomes a practical tool to guide brand support through words and actions.", deliverables: ["Brand foundation document", "Positioning & values", "Voice & messaging", "Audience personas"] },
      { n: "03", letter: "I", t: "Identify", sub: "Brand + Marketing Strategy", body: "We look critically at your markets and goals and identify opportunities for your company to deliver dynamic, meaningful brand experiences at new and existing touchpoints.", deliverables: ["Touchpoint map", "Channel & campaign strategy", "Lifecycle blueprint", "Measurement plan"] },
      { n: "04", letter: "D", t: "Design", sub: "Brand Identity + Visual Design", body: "We integrate strategy, evocative messaging, inspiring design, and innovative technology to create the tools, touchpoints, and total brand experience.", deliverables: ["Brand identity system", "Website design + build", "Sales collateral suite", "Campaign creative"] },
      { n: "05", letter: "E", t: "Execute", sub: "Implement, Manage, Measure", body: "We're your brand advocates — from implementing your strategy and managing your touchpoints, to seeking new opportunities to tell your story and create impact.", deliverables: ["Lifecycle programs live", "Campaign operations", "Reporting dashboards", "Quarterly strategy reviews"] },
    ],
  },

  cta: {
    eyebrow: "",
    title: "If your story isn't closing,",
    italic: "let's fix the story",
    after: "and the close.",
    body: "A written brand assessment in two weeks. Fixed fee. We map your story, your funnel, and where the leak is — a foundation to build from, with us or on your own.",
  },
};

window.BW_CAPABILITIES = BW_CAPABILITIES;
