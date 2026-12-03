/* What Bob the site guide knows (SiteGuide.jsx).

   Edit freely. Each destination is one place Bob can send people:
     id        — short unique name (used by suggestions and fallback)
     title     — link title in Bob's answer
     href      — where it goes
     blurb     — one line under the title
     line      — what Bob says when this is the best match
     keywords  — words or short phrases people might type; phrases score
                 higher than single words. Plurals and -ing forms match
                 automatically, so "website" also catches "websites".

   DRAFT — to be filled out from the site's copy. */

window.BW_GUIDE = {
  greeting: "Hi, I'm Bob. Tell me what you're looking for and I'll point you to the right page.",
  fallbackLine: "I'm not sure I have a page for that one. These are good places to start, or you can ask the team directly.",
  fallback: ["contact", "capabilities", "work"],

  suggestions: [
    { label: "What do you do?", ids: ["capabilities", "about"] },
    { label: "Show me your work", ids: ["work"] },
    { label: "Something's off with our brand", ids: ["triage-quick", "triage"] },
    { label: "What's the Brand Agent?", ids: ["brand-agent"] },
    { label: "Talk to someone", ids: ["contact"] },
  ],

  destinations: [
    {
      id: "capabilities", title: "Capabilities", href: "capabilities.html",
      blurb: "The three practices: Brand, Demand and the Lab.",
      line: "Capabilities is the best overview of what the bureau does and how the three practices fit together.",
      keywords: ["services", "what do you do", "offer", "capabilities", "practice", "brand", "demand", "branding", "strategy", "positioning", "identity", "naming", "marketing", "website", "web design", "campaign", "help with"],
    },
    {
      id: "work", title: "Work", href: "work.html",
      blurb: "Selected case studies from the bureau.",
      line: "The Work page has our selected cases. Each one walks through the problem, the thinking and what we made.",
      keywords: ["work", "case study", "case studies", "portfolio", "examples", "clients", "projects", "results", "receipts"],
    },
    {
      id: "lab", title: "The Lab", href: "lab.html",
      blurb: "Applied AI for marketing, and the tools we build.",
      line: "The Lab is where we build and test AI tools for marketing. It's the place to start for anything AI-related.",
      keywords: ["ai", "artificial intelligence", "lab", "the lab", "tools", "automation", "experiments", "applied ai"],
    },
    {
      id: "brand-agent", title: "Brand Agent", href: "brand-agent.html",
      blurb: "An AI agent built from your brand foundation.",
      line: "That's me, more or less. The Brand Agent page explains how an agent like me gets built from your brand foundation and kept up to date.",
      keywords: ["brand agent", "agent", "bob", "chatbot", "assistant", "ai agent", "on call"],
    },
    {
      id: "vesper", title: "Vesper", href: "vesper.html",
      blurb: "An AI-guided brand foundation builder for founders and small businesses.",
      line: "Vesper is our AI-guided brand foundation builder, made for founders and small businesses who aren't ready for a full engagement yet.",
      keywords: ["vesper", "small business", "founder", "startup", "diy", "budget", "affordable", "early access", "brand foundation"],
    },
    {
      id: "triage-quick", title: "Quick check", href: "index.html#triage",
      blurb: "Tick the symptoms you recognize for an instant read.",
      line: "If something feels off but you can't name it, the quick check on the homepage gives you a first read in under a minute.",
      keywords: ["quick check", "symptoms", "diagnose", "something wrong", "not working", "off", "struggling"],
    },
    {
      id: "triage", title: "Brand Triage", href: "brand-triage.html",
      blurb: "A two-minute intake that sends you a personalized report.",
      line: "The Brand Triage is a two-minute intake. Tell us what hurts and we'll send you a personalized written report.",
      keywords: ["brand triage", "triage", "assessment", "audit", "report", "diagnosis", "evaluate", "health check", "free"],
    },
    {
      id: "benchmarks", title: "BenchMarks", href: "benchmarks.html",
      blurb: "Our running series of benchmarks and research.",
      line: "BenchMarks is our research series. The archive has every past edition.",
      keywords: ["benchmarks", "benchmark", "research", "data", "study", "report"],
    },
    {
      id: "field-notes", title: "Field Notes", href: "field-notes.html",
      blurb: "Essays and notes from the bureau.",
      line: "Field Notes is where we write things down: essays, observations and lessons from the work.",
      keywords: ["field notes", "blog", "articles", "essays", "writing", "insights", "thinking", "news", "read"],
    },
    {
      id: "about", title: "About", href: "about.html",
      blurb: "Who we are and how the bureau works.",
      line: "The About page covers who we are, where we're based and how we like to work.",
      keywords: ["about", "who are you", "team", "people", "history", "story", "founder", "cleveland", "location", "based", "culture", "values"],
    },
    {
      id: "contact", title: "Contact", href: "contact.html",
      blurb: "Tell us what you're working on. We reply within a business day.",
      line: "The Contact page is the quickest way to reach the team. You can also write to hello@boondockwalker.com.",
      keywords: ["contact", "talk", "email", "call", "reach", "get in touch", "hire", "start a project", "pricing", "price", "cost", "quote", "budget", "rates", "proposal", "meeting"],
    },
  ],
};
