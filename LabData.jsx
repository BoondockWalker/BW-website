/* global window */
/* Lab — content. The marketers write the hypothesis. The engineers ship it. Same room, same week. */

const BW_LAB = {
  hero: {
    eyebrow: "§01 / The Lab",
    title: "The Lab.",
    titleItalic: "A bureau for ideas that used to cost millions.",
    spine: "The marketers write the hypothesis. The engineers ship it. Same room, same week.",
    standfirst: "An exploratory sandbox where we prototype the next thing for clients — applications that, until a year ago, would have taken a team of twenty and seven figures to build. Now a pair of us ships a working one in a fortnight.",
    facts: [
      { k: "Cadence", v: "Two-week experiments" },
      { k: "Engagement", v: "Fixed fee" },
      { k: "Output", v: "Client owns it" },
      { k: "Survival rate", v: "About half" },
    ],
  },

  thesis: {
    eyebrow: "§02 / Why the Lab exists",
    title: "We build the tools inside our clients' marketing programs.",
    italic: "The same team that writes the strategy writes the code.",
    standfirst: "A model that scores leads against real sales conversations. An agent that triages inbound like someone who's been on the account for a year. An engine that drafts content in the client's actual voice. Each one lives inside a client's marketing program — not a separate pilot, not a demo, not a SaaS subscription they renew once and forget. Same bureau writes the brand foundation, the strategy, and the code. Same week the problem lands, the first version ships.",
    columns: [
      {
        n: "01",
        head: "The economics shifted",
        body: "Things that used to require a team of twenty and a year of runway can now be prototyped by a pair of us in two weeks. Custom CRM tooling, voice-trained content engines, intent models, agentic triage — the floor on what's worth building has fallen through. We pass that floor through to clients.",
      },
      {
        n: "02",
        head: "The loop is closed",
        body: "When the same firm writes the brief and ships the build, the loop between creative and system runs in days, not quarters. The marketer's question — 'what if every inbound got triaged in under sixty seconds?' — becomes the engineer's commit by Thursday.",
      },
      {
        n: "03",
        head: "Performance marketing is the use case",
        body: "AI's first honest job inside a marketing org isn't the press release. It's the work nobody wants to do: routing inbound, drafting variants, scoring fit, summarising calls. The Lab is built around the work — agents that triage, models that score, tooling that closes the gap between media spend and the next creative round.",
      },
    ],
  },

  rules: {
    eyebrow: "§03 / How the Lab runs",
    title: "Discipline, not theatre.",
    italic: "Six house rules.",
    standfirst: "Every Lab engagement runs the same way. Same shape, same shape of bill, same exit. The rules exist because the alternative — an open-ended pilot with no kill criterion — is how agencies waste a year of a client's budget proving nothing.",
    items: [
      { n: "01", head: "Two-week timebox", body: "Every experiment ships, parks, or dies within a fortnight. Anything that wants longer becomes a production engagement with a different shape." },
      { n: "02", head: "Fixed fee, written up front", body: "We price the experiment, not the hours. If we underestimate, we eat it. The client never gets a surprise invoice from the Lab." },
      { n: "03", head: "Kill criteria, written before the build", body: "We agree what 'failed' looks like before we write a line of code. About half of our experiments hit that line. Saying so out loud is the price of the other half." },
      { n: "04", head: "The client owns the output", body: "Code, weights, prompts, dashboards. No vendor lock, no licensing trap, no 'platform fee' in year two. We hand off the keys when we hand off the work." },
      { n: "05", head: "Marketer + engineer, paired", body: "Every experiment is staffed with one of each from day one. Not a brief thrown over a wall — a shared desk, a shared Slack, a shared commit log." },
      { n: "06", head: "Production is a separate decision", body: "Specimens that work get a second conversation about whether and how to operate them in production. The Lab builds; the bureau runs — and they are priced separately, on purpose." },
    ],
  },

  production: {
    eyebrow: "§04 / In production",
    title: "What's running today.",
    italic: "Quietly, for clients.",
    standfirst: "Successful outputs of the Lab. Each one started as a hypothesis, cleared its kill criteria, and shipped into the client operation it was built for — where it's been running quietly ever since.",
    items: [
      {
        n: "01",
        slug: "budget-planner",
        name: "Launch Budget Planner",
        client: "Mid-market services firm · anonymized",
        what: "Plans the marketing budget for a product launch, area by area and month by month. Pick when the launch goes public and how much there is to spend, or type in the amount that's actually been approved, and it shows what gets funded, what gets scaled back, what waits, and what each cut puts at risk. The plan lives in a shared spreadsheet, so the team can change costs and priorities without calling a developer.",
        metric: "Planning cycle",
        metricValue: "Weeks → days",
        stack: "Shared-sheet data · launch scenarios · budget levels · funding priorities",
        status: "Live",
        demo: {
          video: { src: "assets/lab/budget-planner-demo-v2.mp4", poster: "assets/lab/budget-planner-demo-v2-poster.jpg", label: "Launch Budget Planner · sample data", caption: "A walkthrough with sample data: switching launch timing, stepping the budget down a level at a time, entering an approved amount, then following what gets funded, scaled back or left out." },
          overview: "Launch budgets usually get argued line by line in a spreadsheet, and the trade-offs only show up after something has already been cut. The Planner puts them on the table first. Choose a launch timing and a budget, and every area of the plan updates: what's paid for in full, what runs in a smaller form, what's left out, and what that means for the launch. Must-have work never drops below its minimum version, so the conversation starts from a plan the team can actually defend.",
        },
      },
      {
        n: "02",
        slug: "postage-optimizer",
        name: "USPS Promotion Savings Estimator",
        client: "O'Neil Digital Solutions",
        what: "Asks a mailer a handful of questions about their mail program (volume, postage spend, what they send and who prints it) and returns a plain-English estimate of the USPS promotions they likely qualify for. Each one comes with a savings range, its registration deadline, and the design changes it asks for, along with what the mailer is probably leaving on the table today. It ends with a hand-off to O'Neil's postal team.",
        metric: "Time to an estimate",
        metricValue: "3–5 minutes",
        stack: "USPS promotion calendar · eligibility rules · savings engine · HubSpot hand-off",
        status: "Live",
        caseStudyHref: "case-oneil.html#tool-postage-optimizer",
        demo: {
          video: { src: "assets/lab/postage-optimizer-demo-v4.mp4", poster: "assets/lab/postage-optimizer-demo-v4-poster.jpg", label: "USPS Promotion Savings Estimator", caption: "A sample health plan moves quickly through the questionnaire, then the estimate: its savings range, a priority roadmap, the promotions it likely qualifies for, and the Mail Growth Incentive." },
          overview: "USPS runs a calendar of mailing promotions every year, and most mailers qualify for more of them than they claim. The rules are scattered, though, and the answers mailers get from postal reps don't always agree. The Estimator asks a few quick sets of questions and comes back with a ranked roadmap: which promotions fit, roughly what each is worth, when registration closes, and what the mailpiece would need in order to qualify. It's deliberately a directional estimate rather than a quote, so every figure is a range, and the natural next step is a conversation with O'Neil's postal team.",
        },
      },
      {
        n: "03",
        slug: "comms-audit",
        name: "Communication Assessment",
        client: "O'Neil Digital Solutions",
        what: "A short assessment for healthcare and financial services organizations. Prospects pick the communication challenges they're dealing with, rank the ones that matter most, and get a personalized executive report back: how their challenges connect, what's happening in their part of the industry, a strategic framework, and a 90-day action plan. Their answers and the report go straight into the sales team's CRM.",
        metric: "Time to a report",
        metricValue: "Minutes",
        stack: "Claude · healthcare & financial services editions · HubSpot · WordPress",
        status: "Live",
        caseStudyHref: "case-oneil.html#tool-comms-audit",
        demo: {
          video: { src: "assets/lab/comms-audit-demo-v2.mp4", poster: "assets/lab/comms-audit-demo-v2-poster.jpg", label: "Healthcare Communication Assessment", caption: "A sample Medicare Advantage plan picks and ranks its challenges, then reads through its executive assessment, from the diagnosis to the 90-day action plan." },
          overview: "Health plans and financial institutions usually know their member and customer communications aren't working as well as they should, but not where to start. The Assessment walks them through it. They choose the challenges that apply, from Star Ratings and personalization to paper preference and legacy systems, then rank their top priorities. Claude turns those answers into an executive report written for their segment, emails them a copy, and hands everything to O'Neil's team, so the first sales conversation starts from what the prospect actually said.",
        },
      },
    ],
  },

  specimens: {
    eyebrow: "§05 / Specimens",
    title: "On the bench.",
    italic: "Hypotheses in motion.",
    standfirst: "Experiments in flight or recently concluded. We publish the parked ones too — a Lab page that only shows winners isn't a Lab page, it's a brochure.",
    legend: [
      { key: "shipped", label: "Shipped", color: "forest" },
      { key: "trial", label: "In trial", color: "brass" },
      { key: "parked", label: "Parked", color: "ink3" },
      { key: "concept", label: "Concept", color: "sky300" },
    ],
    items: [
      {
        n: "01",
        name: "Creative Variant Generator",
        hypothesis: "Last week's spend data should write next week's ads — automatically, on brand, with thirty variants on the desk every Monday.",
        build: "Brand-tuned image and copy model wired to the previous week's paid performance report. Outputs a graded variant set into the creative ops queue.",
        result: "30+ variants per week per client. CPM down, CTR up on early tests.",
        status: "trial",
        accent: "brass",
      },
      {
        n: "02",
        name: "Lifecycle Copilot",
        hypothesis: "Lifecycle nurture shouldn't be a quarterly rebuild — it should be a nightly editorial decision against fresh CRM signal.",
        build: "Reads the previous day's CRM motion, proposes sequence edits, sends a morning brief to the lifecycle lead. Nothing fires without a human approval.",
        result: "First client deployment lifts mid-funnel velocity. Still measuring at 60 days.",
        status: "trial",
        accent: "sky300",
      },
      {
        n: "03",
        name: "Sales Call → Asset Pipeline",
        hypothesis: "The best content in the company is already being said on sales calls. Most of it evaporates.",
        build: "Recorded call → structured transcript → drafted one-pager, FAQ entry, and Field Note seed. Editors triage; the bureau publishes.",
        result: "One client now produces six pieces of mid-funnel content a month from material that previously vanished.",
        status: "shipped",
        accent: "clay300",
      },
      {
        n: "04",
        name: "Account Research Brief",
        hypothesis: "An AE shouldn't spend the morning before a discovery call doing the same five searches everyone does. The brief should be on their desk at 7 a.m.",
        build: "Overnight agent: company news, hiring signal, recent product moves, likely pain. Sent as a single page, attached to the calendar invite.",
        result: "Live for the bureau's own sales team. Pilot conversation underway with a client.",
        status: "trial",
        accent: "chalk50",
      },
      {
        n: "05",
        name: "Attribution Synthesist",
        hypothesis: "Attribution dashboards are read by nobody. A two-paragraph weekly summary, written in plain English, gets read by everyone.",
        build: "Reads multi-touch attribution + spend data, writes a Monday summary in the client's voice, highlights anomalies, proposes a redirect.",
        result: "Three clients reading it weekly. Not yet measurably moving spend allocation.",
        status: "trial",
        accent: "sky300",
      },
      {
        n: "06",
        name: "Voice-Match QA Reviewer",
        hypothesis: "An AI editor that flags drafts that don't sound like the brand — before a human editor wastes a pass on them.",
        build: "Trained on approved-vs-rejected pairs from the bureau's archive. Scores drafts on a four-point voice match; rejects the bottom quartile automatically.",
        result: "Saved editor time, but flagged too many false negatives on technical copy. Parked pending a domain-tuned variant.",
        status: "parked",
        accent: "brass",
      },,
      {
        n: "07",
        name: "Client Portal",
        status: "concept",
        accent: "sky300",
        wide: true,
        client: "Risk advisory firm · anonymized",
        hypothesis: "A risk advisor's clients should have something worth opening between renewals, not just a PDF and a phone number.",
        build: "A clickable concept in two versions, one for a family managing its household and one for a company's CFO and audit committee. A morning briefing, live incidents with the one decision they need, coverage in plain terms, the advisor a message away, an annual scorecard, and the year's recap as a book you can page through.",
        result: "Designed and clickable, to show what the client experience could be. It hasn't been built.",
        demo: {
          video: { src: "assets/lab/client-portal-concept-v2.mp4", poster: "assets/lab/client-portal-concept-v2-poster.jpg", label: "Client portal concept · family view", caption: "A sample family's view: the morning dashboard, a wildfire response at their Aspen house where the board-up crew gets authorized, the family's advisor, the annual scorecard, and the year's recap." },
          overview: "Most insurance and risk relationships still run on PDFs, phone calls and a renewal meeting once a year. This concept imagines the relationship as something a client would actually open. The family view greets the principal with what needs his attention, walks through a wildfire response at the Aspen house and the decision waiting on him, keeps the family's advisor a message away, asks how the firm is doing, and delivers the year's recap as a book the family can page through. A second version does the same for a company's CFO and audit committee. It's a concept: designed and clickable, but never built.",
        },
      }
    ],
  },

  receipts: {
    eyebrow: "§06 / Receipts",
    title: "Numbers we can name.",
    italic: "Where the Lab has moved a meter.",
    stats: [
      { v: "60s", k: "Inbound time-to-first-touch with the triage agent in production", c: "forest" },
      { v: "2×", k: "Editor approval rate on voice-cloned drafts versus cold drafts", c: "brass" },
      { v: "+38%", k: "Pipeline conversion lift after deploying the intent-and-fit model", c: "clay300" },
    ],
    // TODO: replace anonymized attribution with a real client quote + named attribution.
    pull: {
      quote: "It stopped feeling like a vendor relationship. They were shipping things on Thursday that we'd asked about on Monday.",
      attrib: "TODO — real client name + title",
    },
  },

  cta: {
    eyebrow: "§07 / Start",
    title: "Bring us a hypothesis.",
    italic: "We'll ship it.",
    after: "Two weeks. Fixed fee.",
    body: "Tell us the question you'd ask if you weren't sure it was askable yet. We'll come back with a working experiment, a kill criterion, and an honest answer — whether or not it becomes anything more.",
  },
};

window.BW_LAB = BW_LAB;
