/* What Bob the site guide knows (SiteGuide.jsx).

   Edit freely. Each destination is one place Bob can send people:
     id        — short unique name (used by suggestions and fallback)
     title     — link title in Bob's answer
     href      — where it goes
     blurb     — one line under the title
     line      — what Bob says when this is the best match
     also      — optional ids to list after this one when it's the best match
     keywords  — words or short phrases people might type. Phrases score
                 higher than single words, and plurals or -ing forms match
                 automatically ("website" also catches "websites").

   Bob shows up to three matches, best first, and never links to the page
   you're already on. If nothing matches he says fallbackLine and offers
   the fallback destinations. */

window.BW_GUIDE = {
  greeting: "Hi, I'm Bob. Tell me what you're looking for and I'll point you to the right page.",
  fallbackLine: "I don't think I have a page for that one. These are good places to start, or you can write to the team directly at hello@boondockwalker.com.",
  fallback: ["contact", "capabilities", "work"],

  suggestions: [
    { label: "What do you do?", ids: ["capabilities", "work", "about"] },
    { label: "Something's off with our brand", ids: ["triage-quick", "triage"] },
    { label: "What's the Brand Agent?", ids: ["brand-agent"] },
    { label: "Meet my fellow agents", ids: ["team"], hideOn: ["brand-agent.html"] },
    { label: "How do you use AI?", ids: ["lab", "brand-agent", "vesper"] },
    { label: "What does it cost?", ids: ["pricing"] },
    { label: "Talk to someone", ids: ["contact"] },
  ],

  destinations: [
    // ——— What the bureau does ———
    {
      id: "capabilities", title: "Capabilities", href: "capabilities.html",
      blurb: "Brand, Demand and the Lab, and how the three fit together.",
      line: "Capabilities is the best overview of what the bureau does. It walks through all three practices and the way we work, start to finish.",
      keywords: ["services", "what do you do", "what you do", "offer", "capabilities", "practices", "process", "how you work", "approach", "guide method", "strategy", "marketing", "help with", "retainer"],
    },
    {
      id: "brand", title: "Brand practice", href: "capabilities.html#brand",
      blurb: "Foundation, identity, naming, voice, collateral and websites.",
      line: "That sits in our Brand practice, which covers everything from the foundation and naming through to identity, voice and the website.",
      keywords: ["brand", "branding", "rebrand", "brand strategy", "positioning", "story", "messaging", "identity", "logo", "visual identity", "naming", "name", "voice", "tone", "collateral", "website", "web design", "site", "packaging", "brand foundation"],
    },
    {
      id: "demand", title: "Demand practice", href: "capabilities.html#demand",
      blurb: "Lifecycle, email, lead scoring, content, sales enablement and HubSpot.",
      line: "That's our Demand practice: nurture, lifecycle email, lead scoring, content and sales enablement, usually built in HubSpot.",
      keywords: ["demand", "demand gen", "lead gen", "leads", "pipeline", "nurture", "lifecycle", "email", "email marketing", "lead scoring", "content", "content marketing", "sales enablement", "attribution", "hubspot", "crm", "marketing automation", "sales"],
    },
    {
      id: "lab", title: "The Lab", href: "lab.html",
      blurb: "Where we prototype AI tools for clients in two-week, fixed-fee experiments.",
      line: "The Lab is where we prototype AI tools for clients. Each experiment is a two-week, fixed-fee test, and the page explains how they run and what's already in production.",
      keywords: ["ai", "artificial intelligence", "lab", "the lab", "applied ai", "tools", "custom tool", "prototype", "experiment", "automation", "app", "software", "build", "machine learning", "llm", "gpt", "postage optimizer", "budget planner"],
    },
    {
      id: "brand-agent", title: "Brand Agent", href: "brand-agent.html",
      blurb: "A team of AI specialists that knows your brand, built from your foundation.",
      line: "That's me, more or less. The Brand Agent page explains how an agent like me gets built from your brand foundation and kept current, and it answers the usual questions too.",
      keywords: ["brand agent", "agent", "ai agent", "bob", "chatbot", "chat bot", "assistant", "on call", "ai that knows our brand", "brand ai"],
    },
    {
      id: "team", title: "Meet the agents", href: "brand-agent.html#team",
      blurb: "Eight AI specialists across Brand and Demand, each with its own job.",
      line: "I don't work alone. There are eight other agents, each with its own job, all working from your brand foundation. The bureau's team sets us up, keeps us current and checks the work.",
      keywords: ["fellow agents", "other agents", "ai team", "agent team", "specialists", "agents", "crew", "who else", "strategist", "copywriter", "writer", "designer", "developer", "seo specialist", "lifecycle"],
    },
    {
      id: "vesper", title: "Vesper", href: "vesper.html",
      blurb: "Our AI-guided brand foundation builder for founders and small businesses.",
      line: "Vesper is our AI-guided brand foundation builder. It's made for founders and small businesses, and the page has the waitlist if you'd like early access.",
      keywords: ["vesper", "small business", "founder", "startup", "solopreneur", "diy", "do it yourself", "budget", "affordable", "cheaper", "early access", "waitlist", "foundation builder"],
    },

    // ——— Finding out what's wrong ———
    {
      id: "triage-quick", title: "Quick check", href: "index.html#triage",
      blurb: "Tick the symptoms you recognize and Dr. Bob gives you a first read.",
      line: "If something feels off but it's hard to name, the quick check on the homepage gives you a first read in about a minute. My colleague Dr. Bob runs it.",
      keywords: ["quick check", "symptoms", "something wrong", "not working", "isnt working", "something off", "feels off", "off", "wrong", "broken", "struggling", "stuck", "problem", "diagnose"],
    },
    {
      id: "triage", title: "Brand Triage", href: "brand-triage.html",
      blurb: "A free two-minute intake that emails you a personalized report.",
      line: "The Brand Triage takes about two minutes. Tell me what's hurting and I'll write you a personalized read, with a PDF copy sent to your inbox. It's free.",
      keywords: ["brand triage", "triage", "assessment", "audit", "brand audit", "report", "diagnosis", "evaluate", "health check", "free", "review my brand", "whats wrong"],
    },

    // ——— The work ———
    {
      id: "work", title: "Selected work", href: "work.html",
      blurb: "All of our selected cases, filterable by practice, industry and outcome.",
      line: "The Work page has our selected cases. You can filter them by practice, industry or outcome to find the ones closest to you.",
      keywords: ["your work", "past work", "see work", "case study", "case studies", "portfolio", "examples", "clients", "projects", "results", "receipts", "industries", "industry", "who have you worked with"],
    },
    {
      also: ["work"], id: "case-tt", title: "TT Electronics IMS", href: "case-tt-electronics.html",
      blurb: "Case study · Electronics manufacturing",
      line: "We've worked in manufacturing, including with TT Electronics. Their case study is a good place to start.",
      keywords: ["manufacturing", "manufacturer", "electronics", "industrial", "b2b", "engineering", "tt electronics", "tt"],
    },
    {
      also: ["work"], id: "case-calyx", title: "Calyx", href: "case-calyx.html",
      blurb: "Case study · Managed IT services",
      line: "For IT and managed services, have a look at our work with Calyx.",
      keywords: ["it services", "it support", "managed it", "managed services", "msp", "technology", "tech", "cybersecurity", "calyx"],
    },
    {
      also: ["work"], id: "case-envera", title: "Envera", href: "case-envera.html",
      blurb: "Case study · Healthcare engagement",
      line: "Our work with Envera is the healthcare example to look at.",
      keywords: ["healthcare", "health care", "health", "medical", "hospital", "wellness", "envera"],
    },
    {
      also: ["work"], id: "case-archdiocese", title: "Archdiocese of Detroit", href: "case-archdiocese-detroit.html",
      blurb: "Case study · Faith and non-profit",
      line: "We've done a good deal of work with faith-based organizations. The Archdiocese of Detroit is a good one to start with.",
      keywords: ["faith", "church", "catholic", "religious", "ministry", "diocese", "archdiocese", "non profit", "nonprofit", "not for profit", "charity", "mission"],
    },
    {
      also: ["work"], id: "case-sacred-heart", title: "Sacred Heart Major Seminary", href: "case-sacred-heart.html",
      blurb: "Case study · Faith and higher education",
      line: "For higher education, our work with Sacred Heart Major Seminary is the one to read.",
      keywords: ["higher education", "higher ed", "university", "college", "seminary", "school", "enrollment", "sacred heart"],
    },
    {
      also: ["work"], id: "case-newbridge", title: "NewBridge Cleveland", href: "case-newbridge.html",
      blurb: "Case study · Education and workforce development",
      line: "NewBridge Cleveland is our workforce development example, and a good one for education non-profits too.",
      keywords: ["workforce", "workforce development", "training", "education", "career", "newbridge"],
    },
    {
      also: ["work"], id: "case-afimac", title: "AFIMAC", href: "case-afimac.html",
      blurb: "Case study · Labor services",
      line: "Our work with AFIMAC covers labor services, and it's a good read if you're shaping a category of your own.",
      keywords: ["labor", "labour", "staffing", "security", "category", "category creation", "afimac"],
    },
    {
      also: ["work"], id: "case-oneil", title: "O'Neil Digital Solutions", href: "case-oneil.html",
      blurb: "Case study · Customer communications",
      line: "O'Neil Digital Solutions is our customer communications case, and it includes two Lab tools we built along the way.",
      keywords: ["customer communications", "communications", "print", "mail", "postage", "statements", "oneil", "o neil"],
    },
    {
      also: ["work"], id: "case-natures-legacy", title: "Nature's Legacy", href: "case-natures-legacy.html",
      blurb: "Case study · Specialty food and CPG",
      line: "For food and consumer packaged goods, Nature's Legacy is a good one to look at.",
      keywords: ["cpg", "consumer packaged goods", "food", "specialty food", "grocery", "retail", "packaging", "natures legacy"],
    },
    {
      also: ["work"], id: "case-cleveland-whiskey", title: "Cleveland Whiskey", href: "case-cleveland-whiskey.html",
      blurb: "Case study · Spirits and CPG",
      line: "Cleveland Whiskey is our spirits case, and a fun read if you're in beverage or CPG.",
      keywords: ["spirits", "whiskey", "whisky", "bourbon", "alcohol", "beverage", "drinks", "distillery", "cleveland whiskey"],
    },
    {
      also: ["work"], id: "case-central-kitchen", title: "Central Kitchen", href: "case-central-kitchen.html",
      blurb: "Case study · Food and education",
      line: "Central Kitchen is a food and education case, all about helping craft food businesses take off.",
      keywords: ["kitchen", "culinary", "restaurant", "food business", "incubator", "central kitchen"],
    },
    {
      also: ["work"], id: "case-maker-town", title: "Maker Town", href: "case-maker-town.html",
      blurb: "Case study · Consumer mobile app",
      line: "Maker Town is our consumer app launch, if you're bringing an app to market.",
      keywords: ["mobile app", "app launch", "consumer", "local", "marketplace", "maker", "maker town"],
    },
    {
      also: ["work"], id: "case-brave-and-boundless", title: "Brave & Boundless", href: "case-brave-and-boundless.html",
      blurb: "Case study · Self-improvement",
      line: "Brave & Boundless is our self-improvement case.",
      keywords: ["self improvement", "personal development", "coaching", "coach", "wellbeing", "brave and boundless", "brave & boundless"],
    },

    // ——— Reading ———
    {
      id: "field-notes", title: "Field Notes", href: "field-notes.html",
      blurb: "Articles from the bureau, new on the 2nd and 4th Tuesday of each month.",
      line: "Field Notes is where we write things down. New notes come out on the 2nd and 4th Tuesday of each month, and you can subscribe there too.",
      keywords: ["field notes", "blog", "articles", "essays", "writing", "insights", "thinking", "newsletter", "subscribe", "read", "posts", "unagency"],
    },
    {
      id: "benchmarks", title: "BenchMarks", href: "benchmarks.html",
      blurb: "One artifact most days, with a little commentary.",
      line: "BenchMarks is a running collection: one artifact most days, like a great piece of design or a line worth keeping, with a note on why it caught our eye. The archive has all of them.",
      keywords: ["benchmarks", "benchmark", "inspiration", "references", "design references", "daily", "reading", "archive", "examples of good branding"],
    },

    // ——— The bureau ———
    {
      id: "backstory", title: "The backstory", href: "backstory.html",
      blurb: "Where the name comes from: an engineer, a heavy boat and two lakes.",
      line: "The name comes from a machine a retired engineer built to walk his fishing boat between two lakes. The backstory page tells it properly.",
      keywords: ["backstory", "name", "why boondock", "boondock walker name", "where does the name", "origin", "story", "history of the name", "what is a boondock walker", "boondocks"],
    },
    {
      id: "about", title: "About", href: "about.html",
      blurb: "Who we are, how the bureau is built and the codes we work by.",
      line: "The About page covers who we are, how the bureau is set up and the codes we work by. We've been at it in Cleveland since 2007.",
      keywords: ["about", "who are you", "team", "meet the team", "whole team", "people", "leadership", "founder", "mark", "principal", "history", "story", "founded", "cleveland", "ohio", "location", "located", "based", "where are you", "culture", "values", "agency", "bureau", "remote"],
    },
    {
      id: "careers", title: "Careers", href: "about.html",
      blurb: "No openings right now, but there's a list at the bottom of About.",
      line: "We don't have any openings right now, but we keep a list. You'll find it at the bottom of the About page, or you can write to hello@boondockwalker.com.",
      keywords: ["careers", "career", "jobs", "job", "hiring", "work for you", "join", "openings", "internship", "intern", "freelance", "apply"],
    },
    {
      id: "pricing", title: "Start a conversation", href: "contact.html",
      blurb: "Tell us a little about the project and your budget range.",
      line: "We don't publish rates, because every engagement is shaped a bit differently. We work on a retainer or by project, and the contact form lets you share a budget range so we can talk it through.",
      keywords: ["pricing", "price", "prices", "cost", "costs", "how much", "fee", "fees", "quote", "estimate", "rates", "budget", "expensive", "afford"],
    },
    {
      id: "contact", title: "Contact", href: "contact.html",
      blurb: "Tell us what you're working on, and Mark reads every message.",
      line: "The Contact page is the easiest way to reach us. You can also write to hello@boondockwalker.com or call 833·997·8574.",
      keywords: ["contact", "talk", "email", "call", "phone", "reach", "get in touch", "hire", "hire you", "start a project", "work with you", "proposal", "meeting", "book", "schedule", "human", "person", "someone"],
    },
  ],
};
