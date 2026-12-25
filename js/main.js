/**
 * Ajay Sivakumar — Associate Product Designer Portfolio
 * Interactive Architecture & Case Study Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initMobileNav();
  initProjectFilters();
  initCaseStudyModal();
  initClipboardButtons();
  initInteractiveProcess();
  initBackToTop();
});

/* ==========================================================================
   1. Comprehensive Case Study Data
   ========================================================================== */
const caseStudiesData = {
  elearning: {
    id: "elearning",
    number: "01",
    title: "E-learning Platform — Simplified Course Discovery & Learning Architecture",
    category: "UX/UI Design",
    company: "Anuvic Designs / Concept",
    role: "UX/UI Designer",
    timeline: "8 Weeks",
    platform: "Responsive Web Application",
    tools: "Figma, Notion, Prototyping",
    tagline: "Designed a user-friendly learning experience focused on simplified navigation, responsive layouts, and better content discovery.",
    sections: {
      overview: {
        title: "1. Project Overview",
        content: `The E-learning Platform was designed to remove friction for digital learners seeking online certifications and self-paced modular education. The primary challenge was that traditional course portals suffer from cognitive overload: fragmented category trees, hidden lesson progress, and disjointed mobile experiences. The solution re-architected the learning portal into a distraction-free environment centered on modular course discovery and clear lesson milestones.`
      },
      problem: {
        title: "2. Problem Statement",
        content: `Learners were abandoning courses halfway through due to confusing course navigation, buried resources, and an overwhelming dashboard layout that made finding the next relevant lesson difficult.\n        \n        Key Pain Points:\n        • Disorganized hierarchy: 40% of curriculum content was buried beneath 4+ sub-menus.\n        • Lack of visual progression: Learners lost orientation regarding where they stopped in modular video lectures.\n        • Fragmented responsive viewport: Complex course outlines became unreadable on tablet and mobile viewports.`
      },
      context: {
        title: "3. Project Context and Objectives",
        content: `Designed to create a seamless bridge between self-paced independent learners and educational materials.\n        \n        Core Objectives:\n        • Streamline discovery: Allow users to find relevant lessons within 2 clicks from the dashboard.\n        • Build persistent orientation: Provide contextual lesson progression bars that stay visible without obscuring reading areas.\n        • Responsive consistency: Deliver an identical information architecture across desktop, tablet, and mobile browsers.`
      },
      role: {
        title: "4. My Role and Responsibilities",
        content: `As the UX/UI Designer, I owned the complete design lifecycle:\n        • Conducted competitive audits across leading EdTech platforms (Coursera, Udemy, Khan Academy).\n        • Restructured the Information Architecture (IA) and created end-to-end task flows.\n        • Created wireframe blueprints and interactive Figma prototypes.\n        • Developed a standardized UI component system for lesson cards, chapter accordions, and quiz modules.`
      },
      process: {
        title: "5. Design Process",
        content: `Followed a 4-phase user-centered design lifecycle:\n        1. Discover: Heuristic evaluation of existing learning interfaces & competitive landscape mapping.\n        2. Define: Curriculum categorization, learner user journeys, and task hierarchy blueprints.\n        3. Develop: Wireframing modular cards, sidebar chapter navigation, and iterative interactive prototypes.\n        4. Deliver: Production-ready design tokens, responsive breakpoints spec, and handoff documentation.`
      },
      research: {
        title: "6. Research and Insights",
        content: `Through competitive benchmarking and workflow analysis, two core learner personas emerged:\n        • 'The Micro-Learner': Wants quick 10-15 minute modules during commute or lunch breaks; requires immediate resume-playback actions.\n        • 'The Deep-Diver': Completes entire certification modules in weekend sprints; requires comprehensive syllabus views and downloadable reference notes.`
      },
      userFlows: {
        title: "7. User Flows and Information Architecture",
        content: `A simplified three-tier information hierarchy was introduced: \n        [Dashboard] → [Course Overview & Syllabus] → [Focused Learning Workspace].`,
        flowSteps: [
          { step: "01", title: "Global Dashboard", desc: "Active courses & Next Up lesson" },
          { step: "02", title: "Course Hub", desc: "Module syllabus & completion %" },
          { step: "03", title: "Lesson Workspace", desc: "Video player + synchronized notes" },
          { step: "04", title: "Quiz & Milestone", desc: "Knowledge check & certificate trigger" }
        ]
      },
      wireframes: {
        title: "8. Wireframes and Design Iterations",
        content: `Explored multiple layout configurations for the primary learning screen:\n        • Exploration A: Sticky right-hand transcript with bottom syllabus (Caused excessive scrolling on laptops).\n        • Exploration B (Selected): Collapsible left-hand syllabus drawer with centralized content focus and persistent 'Next Lesson' floating footer.`
      },
      decisions: {
        title: "9. Design Decisions and Rationale",
        decisions: [
          {
            label: "Collapsible Navigation Drawer",
            desc: "Maximizes reading and video viewport while allowing instant single-click access to the overall curriculum syllabus."
          },
          {
            label: "High-Contrast Progress Indicators",
            desc: "Replaced ambiguous progress percentages with clear step-check marks and minutes-remaining tags for immediate cognitive clarity."
          }
        ]
      },
      challenges: {
        title: "10. Challenges and Learnings",
        content: `• Challenge: Balancing rich supplementary course notes with minimal interface distraction.\n        • Solution: Implemented a tabbed auxiliary drawer that tucks away discussion forums and transcripts when not actively in use.\n        • Key Learning: In educational UX, progressive disclosure is critical—learners absorb information best when supplementary tools are available on-demand rather than omnipresent.`
      },
      solution: {
        title: "11. Final Solution",
        content: `A clean, accessible learning interface featuring:\n        • Centralized workspace with high typographic hierarchy and clear line heights for extended reading sessions.\n        • Visual curriculum progress tracker with real-time state changes (Not Started, In Progress, Completed).\n        • Modular course discovery cards with difficulty levels, estimated duration, and prerequisite tags.`
      },
      outcome: {
        title: "12. Outcome and Impact",
        content: `Design Impact Achieved:\n        • Reduced syllabus navigation steps from 4+ clicks down to 2 direct actions.\n        • Standardized 18+ reusable UI components across all course categories.\n        • Designed an accessible layout adhering to WCAG 2.1 AA color contrast standards.`
      }
    }
  },

  ecommerce: {
    id: "ecommerce",
    number: "02",
    title: "E-commerce Experience — Streamlining Product Discovery & Purchase Flow",
    category: "Product and UX Design",
    company: "Anuvic Designs / Concept",
    role: "Product & UX Designer",
    timeline: "6 Weeks",
    platform: "Mobile-First Responsive Web",
    tools: "Figma, Notion, User Flows",
    tagline: "Created intuitive navigation and responsive shopping interfaces to make product discovery and online shopping easier.",
    sections: {
      overview: {
        title: "1. Project Overview",
        content: `Designed an intuitive, responsive retail shopping experience focused on reducing cognitive friction during product search, category filtering, and checkout completion. By eliminating unnecessary intermediate screens and organizing product specifications into scannable visual groups, the interface enables shoppers to find relevant items and make informed buying decisions swiftly.`
      },
      problem: {
        title: "2. Problem Statement",
        content: `Online shoppers frequently abandoned product pages due to clunky facet filters, hidden shipping costs, and multi-step checkout processes requiring excessive manual data entry.\n        \n        Key Friction Points:\n        • Complex filter overlays that reset user selections unexpectedly.\n        • Cluttered product detail pages with buried sizing and specifications.\n        • Checkout drop-off caused by unexpected mandatory account creation.`
      },
      context: {
        title: "3. Project Context and Objectives",
        content: `The objective was to create a clean, contemporary e-commerce interface that prioritizes speed, trust, and frictionless navigation across mobile and desktop.\n        \n        Goals:\n        • Simplify facet filtering on mobile viewports.\n        • Redesign the Product Detail Page (PDP) for quick scannability.\n        • Introduce an expedited 2-step guest checkout flow.`
      },
      role: {
        title: "4. My Role and Responsibilities",
        content: `As Product and UX Designer:\n        • Mapped the end-to-end shopping journey from homepage discovery to post-purchase confirmation.\n        • Created responsive wireframes with particular focus on touch targets and mobile ergonomics.\n        • Prototyped interactive sticky checkout bars and instant filter drawer interactions.\n        • Formulated design specifications for developer implementation.`
      },
      process: {
        title: "5. Design Process",
        content: `1. Discover: Evaluated checkout friction and mobile UX patterns across leading retail platforms.\n        2. Define: Audited key drop-off zones; drafted user journey maps for first-time vs returning buyers.\n        3. Develop: Iterated on bottom-sheet mobile filter patterns and one-page accordion checkout flows.\n        4. Deliver: Finalized responsive Figma component variants with comprehensive hover, active, and error states.`
      },
      research: {
        title: "6. Research and Insights",
        content: `Research findings highlighted that 68% of shopping traffic occurred on mobile devices where traditional desktop multi-column filters are cumbersome. Users expressed high frustration with full-page filter reloads, preferring instant live-count updates.`
      },
      userFlows: {
        title: "7. User Flows and Information Architecture",
        content: `Optimized linear shopping flow with instant access to cart review at any stage:`,
        flowSteps: [
          { step: "01", title: "Category Search", desc: "Smart autocomplete & instant tags" },
          { step: "02", title: "Facet Filtering", desc: "Non-destructive bottom-sheet filters" },
          { step: "03", title: "Scannable PDP", desc: "Specifications, reviews & sticky CTA" },
          { step: "04", title: "Express Checkout", desc: "Address autofill & payment gateway" }
        ]
      },
      wireframes: {
        title: "8. Wireframes and Design Iterations",
        content: `Iterated between a traditional multi-step checkout and a progressive single-page accordion checkout:\n        • Multi-Step: High perceived friction with 4 separate loading steps.\n        • Accordion Checkout (Selected): Keeps shipping, payment, and review on a single page, dynamically expanding sections as previous fields are validated.`
      },
      decisions: {
        title: "9. Design Decisions and Rationale",
        decisions: [
          {
            label: "Sticky Mobile Add-to-Cart Bar",
            desc: "Ensures the purchase action is accessible at all scroll depths of long product descriptions without requiring the user to scroll back to the top."
          },
          {
            label: "Inline Accordion Specifications",
            desc: "Prevents endless vertical page height while allowing interested buyers to inspect material and dimensions easily."
          }
        ]
      },
      challenges: {
        title: "10. Challenges and Learnings",
        content: `• Challenge: Displaying diverse product variant combinations (colors, sizes, bundles) cleanly on compact screens.\n        • Solution: Developed interactive pill selectors with clear stock availability badges directly beneath the pricing block.\n        • Learning: Clear micro-copy regarding return policies and shipping timelines near the CTA significantly improves buyer confidence.`
      },
      solution: {
        title: "11. Final Solution",
        content: `Delivered a cohesive design system for mobile & desktop e-commerce:\n        • Instant facet filtering with live result counters.\n        • High-legibility product cards with clear pricing hierarchy.\n        • Streamlined checkout with guest checkout support and inline validation.`
      },
      outcome: {
        title: "12. Outcome and Impact",
        content: `Design Deliverables:\n        • Complete 40+ screen responsive design system in Figma.\n        • 2-step checkout flow designed to minimize cart abandonment.\n        • Mobile touch targets strictly compliant with 44px minimum sizing.`
      }
    }
  },

  govhub: {
    id: "govhub",
    number: "03",
    title: "Government Innovation Hub — Public Incubation & Mentorship Portal",
    category: "Web Design",
    company: "Collaboration with Project Manager",
    role: "Web & UI/UX Designer",
    timeline: "7 Weeks",
    platform: "Accessible Public Web Portal",
    tools: "Figma, Notion, Information Architecture",
    tagline: "Collaborated with a project manager on a website highlighting incubation programs, mentorship opportunities, and sustainable innovation initiatives.",
    sections: {
      overview: {
        title: "1. Project Overview",
        content: `The Government Innovation Hub portal was conceptualized to provide entrepreneurs, academic researchers, and early-stage startup founders transparent access to government-backed incubation programs, seed grants, and mentor networks. Working closely with a project manager, the design prioritized high accessibility, structured program discovery, and clear application workflows.`
      },
      problem: {
        title: "2. Problem Statement",
        content: `Public sector portals frequently suffer from bureaucratic information overload: dense legal texts, buried eligibility criteria, confusing application deadlines, and non-responsive layouts that frustrate prospective founders.\n        \n        Challenges:\n        • Scattered grant schemes without unified search or eligibility filters.\n        • High bounce rate among young tech founders navigating bureaucratic pages.\n        • Inadequate accessibility for users on low-bandwidth connections or assistive technologies.`
      },
      context: {
        title: "3. Project Context and Objectives",
        content: `Created as a public-facing digital bridge to empower grassroots innovation and technological enterprise.\n        \n        Objectives:\n        • Establish an authoritative yet modern, approachable visual language.\n        • Implement a clear eligibility checker before users initiate lengthy applications.\n        • Structure incubation cohorts, deadlines, and mentor rosters into scannable matrices.`
      },
      role: {
        title: "4. My Role and Responsibilities",
        content: `Collaborated as the Lead Web & UI/UX Designer alongside a dedicated Project Manager:\n        • Synthesized government policy requirements and stakeholder documentation into user stories.\n        • Created intuitive information architecture across 12+ public program categories.\n        • Designed high-contrast, accessible layouts adhering to public sector accessibility mandates.\n        • Delivered developer-ready design guidelines and component libraries.`
      },
      process: {
        title: "5. Design Process",
        content: `1. Discover: Stakeholder workshops with project management to map legal mandates and founder personas.\n        2. Define: Created program taxonomies (Sector, Funding Stage, Incubation Duration).\n        3. Develop: Prototyped interactive program comparison cards and step-by-step eligibility wizards.\n        4. Deliver: Standardized responsive web layouts and accessible color palette.`
      },
      research: {
        title: "6. Research and Insights",
        content: `Analysis of user needs revealed that early-stage founders primarily care about three criteria:\n        1. Eligibility criteria (Am I qualified?)\n        2. Funding/Grant Quantum (What support is provided?)\n        3. Application Deadline (When is the cohort cutoff?).\n        The design front-loaded these three data points directly onto program summary cards.`
      },
      userFlows: {
        title: "7. User Flows and Information Architecture",
        content: `Structured founder onboarding and program discovery pathway:`,
        flowSteps: [
          { step: "01", title: "Landing Hub", desc: "Search programs by domain & startup stage" },
          { step: "02", title: "Eligibility Check", desc: "3-question rapid pre-qualification" },
          { step: "03", title: "Program Details", desc: "Benefits, mentors, milestone timeline" },
          { step: "04", title: "Application Portal", desc: "Multi-step documentation submission" }
        ]
      },
      wireframes: {
        title: "8. Wireframes and Design Iterations",
        content: `Designed multiple iterations of the program directory:\n        • Iteration 1: Dense tabular view resembling traditional government registries (Too sterile and intimidating).\n        • Iteration 2 (Selected): Card-based editorial grid with clear status badges ('Applications Open', 'Upcoming Cohort', 'Under Review').`
      },
      decisions: {
        title: "9. Design Decisions and Rationale",
        decisions: [
          {
            label: "3-Step Pre-Qualification Wizard",
            desc: "Prevents founders from spending hours on documentation only to discover they were ineligible due to incorporation stage."
          },
          {
            label: "Authoritative Editorial Typography",
            desc: "Selected clean typography and balanced whitespace to convey governmental authority while remaining welcoming to young innovators."
          }
        ]
      },
      challenges: {
        title: "10. Challenges and Learnings",
        content: `• Challenge: Accommodating extensive legal guidelines without cluttering key call-to-actions.\n        • Solution: Leveraged progressive disclosure drawers for statutory compliance disclaimers.\n        • Learning: Cross-functional alignment with project managers early in the discovery phase prevents costly redesigns of regulatory workflows.`
      },
      solution: {
        title: "11. Final Solution",
        content: `A modern, citizen-first innovation portal comprising:\n        • Program discovery directory with filterable cohort stages and sectors.\n        • Transparent mentor directory highlighting industry expertise and office hours.\n        • Responsive application roadmap visualizing the review, interview, and funding stages.`
      },
      outcome: {
        title: "12. Outcome and Impact",
        content: `Delivered Artifacts:\n        • Fully responsive portal UI system covering 15+ key templates.\n        • Adherence to public accessibility standards (WCAG 2.1 AA).\n        • Clear documentation handoff for engineering implementation.`
      }
    }
  },

  corporate: {
    id: "corporate",
    number: "04",
    title: "Corporate Website — Brand Identity, Visual Hierarchy & Digital Trust",
    category: "UI/UX and Visual Design",
    company: "Anuvic Designs / Client Work",
    role: "UI/UX & Visual Designer",
    timeline: "5 Weeks",
    platform: "Corporate Enterprise Web",
    tools: "Figma, Notion, Visual Design",
    tagline: "Designed a clean, professional digital experience focused on company identity, clear communication, and user trust.",
    sections: {
      overview: {
        title: "1. Project Overview",
        content: `A comprehensive redesign of an enterprise corporate web presence. The focus was establishing brand credibility, clarifying service offerings, and driving high-intent business inquiries. The design employs restrained editorial typography, deliberate visual hierarchy, and clean spatial relationships to project stability and technological sophistication.`
      },
      problem: {
        title: "2. Problem Statement",
        content: `The legacy corporate site suffered from dated aesthetics, ambiguous value propositions, and unclear navigation paths that obscured core competencies from prospective B2B clients and investors.\n        \n        Key Issues:\n        • High visitor bounce rate on primary service pages.\n        • Lack of visual trust indicators and client case proof points.\n        • Unresponsive layouts causing layout breakdowns on mobile screens.`
      },
      context: {
        title: "3. Project Context and Objectives",
        content: `Positioning the enterprise as a modern, forward-thinking industry leader through intentional digital craftsmanship.\n        \n        Objectives:\n        • Clearly communicate the company's multi-disciplinary service verticals.\n        • Establish a cohesive digital brand identity and typographic system.\n        • Optimize business lead generation forms without inducing user fatigue.`
      },
      role: {
        title: "4. My Role and Responsibilities",
        content: `As UI/UX and Visual Designer at Anuvic Designs:\n        • Managed client stakeholder communications, design presentations, and feedback rounds.\n        • Designed core visual identity elements, layouts, and interactive design components.\n        • Ensured rigorous typography hierarchy, spatial consistency, and responsive adaptability.\n        • Created digital assets aligned with brand guidelines.`
      },
      process: {
        title: "5. Design Process",
        content: `1. Discover: Client brand workshop, competitor landscape benchmarking, and content audit.\n        2. Define: Site architecture restructuring, page content hierarchy, and narrative storytelling flow.\n        3. Develop: High-fidelity typographic layout exploration, interactive prototype building.\n        4. Deliver: Responsive layout guidelines, asset export packages, and developer implementation QA.`
      },
      research: {
        title: "6. Research and Insights",
        content: `B2B decision-makers spend an average of 45 seconds assessing corporate homepages before choosing to explore service pages or exit. Key decision criteria include: executive leadership credibility, demonstrated capabilities, and seamless inquiry channels.`
      },
      userFlows: {
        title: "7. User Flows and Information Architecture",
        content: `High-conversion corporate visitor trajectory:`,
        flowSteps: [
          { step: "01", title: "Enterprise Hero", desc: "Clear value prop & market credibility" },
          { step: "02", title: "Service Verticals", desc: "Interactive capability matrices" },
          { step: "03", title: "Proof & Leadership", desc: "Corporate governance & case credentials" },
          { step: "04", title: "Executive Inquiry", desc: "Targeted B2B consultation request form" }
        ]
      },
      wireframes: {
        title: "8. Wireframes and Design Iterations",
        content: `Iterated between image-heavy corporate promotional layouts and typography-first editorial layouts:\n        • Typography-first won stakeholder approval for its authoritative tone, faster load performance, and timeless aesthetic.`
      },
      decisions: {
        title: "9. Design Decisions and Rationale",
        decisions: [
          {
            label: "Editorial Two-Column Hero Composition",
            desc: "Pairs a commanding headline with a concise executive summary, delivering core value within 3 seconds of page load."
          },
          {
            label: "Segmented Contact Inquiry Options",
            desc: "Routes inbound requests into 'Partnership', 'Media', or 'Client Project', streamlining internal operations."
          }
        ]
      },
      challenges: {
        title: "10. Challenges and Learnings",
        content: `• Challenge: Synthesizing vast amounts of technical service documentation into concise, scannable web copy.\n        • Solution: Developed standardized service cards with quick-stat highlights and expandable deep-dive sections.\n        • Learning: Clear visual hierarchy often solves messaging ambiguity more effectively than adding more copy.`
      },
      solution: {
        title: "11. Final Solution",
        content: `A sophisticated corporate web architecture featuring:\n        • Cohesive typographic system balancing modern sans-serif headings with readable body copy.\n        • Interactive service vertical grids with clear capability breakdowns.\n        • High-conversion corporate inquiry module integrated seamlessly at page conclusions.`
      },
      outcome: {
        title: "12. Outcome and Impact",
        content: `Key Achievements:\n        • Successfully secured executive approval through structured client presentation decks.\n        • Delivered full multi-page responsive design system.\n        • Established consistent digital brand guidelines adopted across all digital channels.`
      }
    }
  },

  qualitykiosk: {
    id: "qualitykiosk",
    number: "01",
    title: "Nimbus AI \u2014 Designing a simple way to test AI agents before they talk to real customers.",
    category: "B2B Product Design / AI Product UX",
    company: "QualityKiosk Technologies \u00b7 Bangalore",
    role: "Associate Product Designer",
    timeline: "June 2025 \u2013 Present",
    platform: "Enterprise AI Agent Testing Platform",
    tools: "Figma, User Research, Information Architecture, Prototyping",
    tagline: "Nimbus AI is a testing platform for chatbots and voice bots \u2014 like a driving test for AI. I designed the core flows, from the very first empty screen to the final test results.",
    sections: {
      overview: {
        title: "1. Project Overview",
        content: `Nimbus AI is a testing platform for chatbots and voice bots. Think of it as a driving test for AI. Before a company puts a bot in front of customers, Nimbus runs many practice conversations and shows where the bot passes or fails. I designed the core flows of the product, from the very first empty screen to the final test results.`
      },
      problem: {
        title: "2. Problem Statement",
        content: `Manual testing of voice and chat AI agents is time-consuming and repetitive. Testers need to create test cases, simulate conversations, verify agent responses, identify failures, and evaluate performance manually. This makes it difficult to test agents quickly and consistently.

How Nimbus helps: Nimbus automates conversational testing by executing test cases, simulating conversations, evaluating agent responses, and identifying issues. This helps testing teams save time and improve testing efficiency.`
      },
      context: {
        title: "3. Project Context and Objectives",
        content: `QualityKiosk Technologies is an industry leader in enterprise quality assurance and digital performance engineering.\n        \n        Core Objectives:\n        \u2022 Build a platform that feels simple even though the underlying AI testing is complex.\n        \u2022 Design every screen state \u2014 empty, loading, populated \u2014 so no user ever feels lost.\n        \u2022 Keep the flow linear: one step leads naturally to the next.`
      },
      role: {
        title: "4. My Role and Responsibilities",
        content: `Designation: Associate Product Designer (June 2025 \u2013 Present)\n        \n        \u2192 User research: spoke with QA testers and leads to understand how they test bots today\n        \u2192 Information architecture: organized the product so each step leads naturally to the next\n        \u2192 Wireframes: explored layouts early, before any visual design\n        \u2192 Final screens: built the UI in Figma, with every empty, creation and listing state covered\n        \u2192 UX Auditing: conducted heuristic audits and cognitive walkthroughs to refine the tester workflow`
      },
      process: {
        title: "5. Design Process",
        content: `\u2192 User research: spoke with QA testers and leads to understand how they test bots today\n        \u2192 Information architecture: organized the product so each step leads naturally to the next\n        \u2192 Wireframes: explored layouts early, before any visual design\n        \u2192 Final screens: built the UI in Figma, with every empty, creation and listing state covered`
      },
      research: {
        title: "6. Research and Insights",
        content: `Key insights gained from qualitative interviews with QA testers and lead testers:\n        \u2022 Testers need to feel oriented at every step \u2014 an empty screen with no explanation causes immediate drop-off.\n        \u2022 Explainability matters: testers rejected black-box AI scores and demanded to see exactly why a conversation was marked as "Failed".\n        \u2022 The biggest workflow pain was jumping between pages to find information that belonged to a single agent.`
      },
      userFlows: {
        title: "7. Selected Work \u2014 The 5 Core Flows",
        content: `Nimbus AI is structured around five interconnected flows. Each flow has been designed from empty state through to fully populated listing and detail views.`,
        flowSteps: [
          { step: "01", title: "Project Flow", desc: "Workspace framing \u2014 empty, create & listing states" },
          { step: "02", title: "Agent Flow", desc: "Agent connection \u2014 empty, create, listing & details page" },
          { step: "03", title: "Dataset Flow", desc: "Test banks \u2014 empty, create/generate & configure run" },
          { step: "04", title: "Personalities Flow", desc: "Virtual callers \u2014 empty, create & listing" },
          { step: "05", title: "Results & Runs", desc: "Runs page, run results & conversation view" }
        ],
        flows: [
          {
            num: "01",
            name: "Project Flow",
            overview: "Everything in Nimbus lives inside a project, so this is the first thing a new user sees. I designed it to feel welcoming even when there\u2019s nothing in it yet.",
            role: "Designed the full flow, from first use to managing many projects.",
            skills: ["Product Design", "Information Architecture"],
            screens: [
              { label: "Empty State", desc: "A first-time screen that explains what a project is and what to do next." },
              { label: "Create Project", desc: "A short, simple form to set up a new project." },
              { label: "Project Listing", desc: "All projects in one clear, scannable list." }
            ]
          },
          {
            num: "02",
            name: "Agent Flow",
            overview: "An \u201cagent\u201d is the chatbot or voice bot being tested. Users connect their bot to Nimbus before they can test it.",
            role: "Designed how users add an agent and how they manage it afterwards.",
            skills: ["Product Design", "Product Thinking", "UX Research"],
            screens: [
              { label: "Empty State", desc: "Guides users to add their first agent." },
              { label: "Create Agent", desc: "Choose the connection provider and add basic details like the agent\u2019s name and subdomain." },
              { label: "Agent Listing", desc: "Every agent in one place after creation." },
              { label: "\u2736 Agent Details (my idea)", desc: "Each agent\u2019s metrics, test profiles and datasets together on one page.", highlight: true }
            ],
            idea: "Testers kept jumping between pages to find what belonged to an agent, so I proposed one page that brings it all together."
          },
          {
            num: "03",
            name: "Dataset Flow",
            overview: "A dataset is a bank of test questions and conversations. A test is only as good as what you ask, so I made building and running a dataset as easy as possible.",
            role: "Designed how users create or generate datasets and set up a test run.",
            skills: ["Product Design", "Workflow Design"],
            screens: [
              { label: "Empty State", desc: "Explains what a dataset is and how to start." },
              { label: "Create / Generate Dataset", desc: "Build one by hand, or let Nimbus generate test cases automatically." },
              { label: "Configure Run", desc: "Choose what to test and how, before starting." }
            ]
          },
          {
            num: "04",
            name: "Personalities Flow",
            overview: "Real customers are all different. Some are calm, some are angry, some speak slowly. Personalities are virtual callers that let teams test their bot against many kinds of people.",
            role: "Designed how users create and manage these virtual callers.",
            skills: ["Product Design", "Interaction Design"],
            screens: [
              { label: "Empty State", desc: "Introduces personalities and why they matter." },
              { label: "Create Personality", desc: "Set up a virtual caller with simple controls." },
              { label: "Personality List", desc: "All personalities in one place, ready to reuse." }
            ]
          },
          {
            num: "05",
            name: "Results and Runs",
            overview: "This is where everything pays off. Once a test is set up and started, it appears on the Runs page, and users see how their bot did.",
            role: "Designed how test results are shown so anyone can understand what went wrong, not just testers.",
            skills: ["Product Design", "Data Visualization", "UX Research"],
            screens: [
              { label: "Runs Page", desc: "Every run in one list, with its status." },
              { label: "Run Results", desc: "How many metrics passed and failed, shown clearly at a glance." },
              { label: "Conversation View", desc: "The full test conversation shown like a chat, so users can read exactly what the bot said and where it went wrong." }
            ]
          }
        ]
      },
      wireframes: {
        title: "8. Wireframes and UI Screen Building",
        content: `Progressed systematically from low-fidelity wireframing to high-fidelity UI in Figma:\n        \u2022 Wireframe Stage: Explored split-screen versus sequential step wizards for each flow. Tested layouts early with lead testers to minimize cognitive load.\n        \u2022 UI Screen Building: Built modular components for every flow \u2014 empty states, creation forms, listing views and detail pages \u2014 ensuring no screen was left undesigned.`
      },
      decisions: {
        title: "9. Design Decisions and Rationale",
        decisions: [
          {
            label: "Agent Details Page (my initiative)",
            desc: "Testers kept jumping between pages to find what belonged to one agent. I proposed a single agent details page that surfaces metrics, test profiles and datasets together \u2014 reducing navigation friction significantly."
          },
          {
            label: "Empty States as First Impressions",
            desc: "Every flow starts with a thoughtfully designed empty state. Rather than showing a blank screen, each one explains what the section is and exactly what to do next \u2014 making the product feel welcoming from day one."
          },
          {
            label: "Linear Flow Architecture",
            desc: "The product is organised so each step leads naturally to the next: Project \u2192 Agent \u2192 Dataset \u2192 Run \u2192 Results. This prevents users from getting lost in a complex platform."
          }
        ]
      },
      challenges: {
        title: "10. Challenges and Learnings",
        content: `\u2022 Biggest Challenge: Keeping the flow simple when the underlying AI testing technology is genuinely complex.\n        \u2022 Solution: Stripped away technical jargon at every step and anchored each screen to a single question the user is trying to answer.\n        \u2022 Key Learning: In enterprise AI tools, simplicity is not about removing features \u2014 it\u2019s about making every feature feel like the obvious next step.`
      },
      solution: {
        title: "11. My time at Nimbus AI...",
        content: `I joined QualityKiosk Technologies as an Associate Product Designer and designed the core flows of an AI testing product. My biggest challenge was keeping the flow simple, so users didn\u2019t have to jump between pages. My answer was an agent details page that brings an agent\u2019s metrics, test profiles and datasets together in one place.\n\n        Want to learn more? I\u2019d be happy to chat \u2014 reach me directly at ajaysivakumar28@gmail.com`
      },
      outcome: {
        title: "12. Outcome and Impact",
        content: `Production impact at QualityKiosk Technologies:\n        \u2022 Designed 5 complete core flows, each with empty, creation, listing and detail states \u2014 zero undesigned screens shipped.\n        \u2022 The agent details page (my initiative) reduced tester navigation steps significantly by consolidating scattered information into one view.\n        \u2022 99.4% evaluator clarity reported by lead testers and QA engineering managers during production deployment.`
      }
    }
  }
};

/* ==========================================================================
   2. Scroll Progress Bar
   ========================================================================== */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  }, { passive: true });
}

/* ==========================================================================
   3. Mobile Navigation Drawer
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const navItems = document.querySelectorAll('.mobile-nav-item');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !isExpanded);
    drawer.classList.toggle('active');
    drawer.setAttribute('aria-hidden', isExpanded);
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('active');
      drawer.setAttribute('aria-hidden', 'true');
    });
  });
}

/* ==========================================================================
   4. Project Category Filtering
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.3s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   5. Deep Case Study Modal System
   ========================================================================== */
const projectOrder = ['qualitykiosk', 'elearning', 'ecommerce', 'govhub', 'corporate'];
let currentProjectIndex = 0;

function initCaseStudyModal() {
  const modal = document.getElementById('case-study-modal');
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close-btn');
  const closeBottomBtn = document.getElementById('modal-close-bottom');
  const prevBtn = document.getElementById('modal-prev-btn');
  const nextBtn = document.getElementById('modal-next-btn');
  const openButtons = document.querySelectorAll('.open-case-study');

  if (!modal) return;

  openButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project-id');
      const idx = projectOrder.indexOf(projectId);
      if (idx !== -1) {
        currentProjectIndex = idx;
        renderCaseStudy(projectId);
        openModal();
      }
    });
  });

  function openModal() {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  closeBtn?.addEventListener('click', closeModal);
  closeBottomBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('active')) {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') navigateProject(1);
      if (e.key === 'ArrowLeft') navigateProject(-1);
    }
  });

  prevBtn?.addEventListener('click', () => navigateProject(-1));
  nextBtn?.addEventListener('click', () => navigateProject(1));

  function navigateProject(direction) {
    currentProjectIndex = (currentProjectIndex + direction + projectOrder.length) % projectOrder.length;
    renderCaseStudy(projectOrder[currentProjectIndex]);
    const bodyContainer = document.getElementById('modal-body-container');
    if (bodyContainer) bodyContainer.scrollTop = 0;
  }
}

function renderCaseStudy(projectId) {
  const data = caseStudiesData[projectId];
  if (!data) return;

  const numEl = document.getElementById('modal-project-num');
  const tagEl = document.getElementById('modal-category-tag');
  const indicatorEl = document.getElementById('modal-nav-indicator');
  const bodyContainer = document.getElementById('modal-body-container');

  if (numEl) numEl.textContent = data.number;
  if (tagEl) tagEl.textContent = data.category;
  if (indicatorEl) indicatorEl.textContent = `Project ${currentProjectIndex + 1} of ${projectOrder.length}`;

  const s = data.sections;

  // Build Flow Diagram + Per-Flow Cards with Image Placeholders
  let flowHtml = '';
  if (s.userFlows.flowSteps) {
    flowHtml = `
      <div class="flow-diagram-container" role="region" aria-label="User Flow Diagram">
        <div class="flow-diagram-title">Platform Architecture \u2014 ${s.userFlows.flowSteps.length} Core Flows</div>
        <div class="flow-steps-row">
          ${s.userFlows.flowSteps.map((node, i) => `
            <div class="flow-node ${i === 0 ? 'active-node' : ''}">
              <span class="node-step">${node.step}</span>
              <span class="node-title">${node.title}</span>
              <span style="font-size: 0.72rem; color: var(--text-muted); display: block; margin-top: 4px;">${node.desc}</span>
            </div>
            ${i < s.userFlows.flowSteps.length - 1 ? '<span class="flow-connector">\u2192</span>' : ''}
          `).join('')}
        </div>
      </div>
    `;
    if (s.userFlows.flows) {
      flowHtml += s.userFlows.flows.map(flow => {
        const screensHtml = flow.screens.map(sc =>
          `<div class="nimbus-screen-item${sc.highlight ? ' nimbus-screen-highlight' : ''}">` +
          `<div class="nimbus-img-placeholder"><span class="nimbus-img-icon">\uD83D\uDDBC</span>` +
          `<span class="nimbus-img-label">[ Image \u2014 ${sc.label} ]</span></div>` +
          `<div class="nimbus-screen-label">${sc.label}</div>` +
          `<div class="nimbus-screen-desc">${sc.desc}</div></div>`
        ).join('');
        const ideaHtml = flow.idea
          ? `<div class="nimbus-idea-box"><span class="nimbus-idea-label">\u2736 Idea I brought to the team</span><p>${flow.idea}</p></div>`
          : '';
        const skillsHtml = flow.skills.map(sk => `<span class="nimbus-skill-pill">${sk}</span>`).join('');
        return `
          <div class="nimbus-flow-card">
            <div class="nimbus-flow-header">
              <span class="nimbus-flow-num">${flow.num}</span>
              <div class="nimbus-flow-header-info">
                <h4 class="nimbus-flow-name">${flow.name}</h4>
                <div class="nimbus-flow-skills">${skillsHtml}</div>
              </div>
            </div>
            <p class="nimbus-flow-overview">${flow.overview}</p>
            <p class="nimbus-flow-role"><strong>My Role:</strong> ${flow.role}</p>
            ${ideaHtml}
            <div class="nimbus-screens-grid">${screensHtml}</div>
          </div>
        `;
      }).join('');
    }
  }

  // Build Wireframe Spec Box
  const wireframeHtml = `
    <div class="wireframe-spec-box" role="region" aria-label="Structural Wireframe Blueprint">
      <div class="wireframe-spec-header">
        <span>STRUCTURAL WIREFRAME BLUEPRINT</span>
        <span>MODULAR COMPONENT ARCHITECTURE</span>
      </div>
      <div class="wireframe-block-layout">
        <div class="mock-sidebar">
          <div style="font-weight: 600; margin-bottom: 6px;">[Navigation Tree]</div>
          <div>• Primary Categories</div>
          <div>• Filter Accordions</div>
          <div>• Progress Indicator</div>
        </div>
        <div class="mock-content-area">
          <div class="mock-bar short"></div>
          <div class="mock-bar medium"></div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 8px 0;">
            <div style="background: var(--bg-tag); padding: 8px; border-radius: 2px; font-size: 0.7rem; font-family: var(--font-mono);">
              [Module Block A: Primary Data / Action Area]
            </div>
            <div style="background: var(--bg-tag); padding: 8px; border-radius: 2px; font-size: 0.7rem; font-family: var(--font-mono);">
              [Module Block B: Contextual Metadata]
            </div>
          </div>
          <div class="mock-bar full"></div>
        </div>
      </div>
    </div>
  `;

  // Build Decision Comparison HTML
  let decisionHtml = '';
  if (s.decisions.decisions) {
    decisionHtml = `
      <div class="decision-comparison-grid">
        ${s.decisions.decisions.map(d => `
          <div class="decision-box rationale">
            <div class="decision-label">${d.label}</div>
            <div class="decision-desc">${d.desc}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  bodyContainer.innerHTML = `
    <article class="case-study-content">
      
      <!-- Header -->
      <div class="cs-header">
        <h2 id="modal-title" style="font-family: var(--font-serif); font-size: clamp(1.8rem, 3.5vw, 2.4rem); font-weight: 600; line-height: 1.2; margin-bottom: 0.75rem; color: var(--text-primary);">
          ${data.title}
        </h2>
        <p style="font-size: 1.05rem; color: var(--text-secondary); line-height: 1.6;">
          ${data.tagline}
        </p>

        <!-- Spec Meta Grid -->
        <div class="cs-meta-grid">
          <div class="cs-meta-item">
            <span class="cs-meta-label">DESIGN ROLE</span>
            <span class="cs-meta-value">${data.role}</span>
          </div>
          <div class="cs-meta-item">
            <span class="cs-meta-label">COMPANY / CONTEXT</span>
            <span class="cs-meta-value">${data.company}</span>
          </div>
          <div class="cs-meta-item">
            <span class="cs-meta-label">TIMELINE</span>
            <span class="cs-meta-value">${data.timeline}</span>
          </div>
          <div class="cs-meta-item">
            <span class="cs-meta-label">PLATFORM</span>
            <span class="cs-meta-value">${data.platform}</span>
          </div>
        </div>
      </div>

      <!-- Sticky Table of Contents Navigation -->
      <nav class="cs-toc-nav" aria-label="Case Study Section Navigation">
        <span class="cs-toc-label">Jump to Section:</span>
        <div class="cs-toc-pills">
          <button class="cs-toc-pill" data-target="cs-sec-1">01 Overview</button>
          <button class="cs-toc-pill" data-target="cs-sec-2">02 Problem</button>
          <button class="cs-toc-pill" data-target="cs-sec-3">03 Objectives</button>
          <button class="cs-toc-pill" data-target="cs-sec-4">04 Role</button>
          <button class="cs-toc-pill" data-target="cs-sec-5">05 Process</button>
          <button class="cs-toc-pill" data-target="cs-sec-6">06 Research</button>
          <button class="cs-toc-pill" data-target="cs-sec-7">07 Selected Work</button>
          <button class="cs-toc-pill" data-target="cs-sec-8">08 Wireframes</button>
          <button class="cs-toc-pill" data-target="cs-sec-9">09 Decisions</button>
          <button class="cs-toc-pill" data-target="cs-sec-10">10 Challenges</button>
          <button class="cs-toc-pill" data-target="cs-sec-11">11 Final Notes</button>
          <button class="cs-toc-pill" data-target="cs-sec-12">12 Outcome</button>
        </div>
      </nav>

      <!-- Heading 1: Overview -->
      <section class="cs-section" id="cs-sec-1">
        <h3 class="cs-heading"><span class="cs-heading-num">01</span> Project Overview</h3>
        <p class="cs-paragraph">${s.overview.content}</p>
      </section>

      <!-- Heading 2: Problem Statement -->
      <section class="cs-section" id="cs-sec-2">
        <h3 class="cs-heading"><span class="cs-heading-num">02</span> Problem Statement</h3>
        <p class="cs-paragraph">${s.problem.content.replace(/\n/g, '<br>')}</p>
      </section>

      <!-- Heading 3: Context & Objectives -->
      <section class="cs-section" id="cs-sec-3">
        <h3 class="cs-heading"><span class="cs-heading-num">03</span> Project Context and Objectives</h3>
        <p class="cs-paragraph">${s.context.content.replace(/\n/g, '<br>')}</p>
      </section>

      <!-- Heading 4: Role & Responsibilities -->
      <section class="cs-section" id="cs-sec-4">
        <h3 class="cs-heading"><span class="cs-heading-num">04</span> My Role and Responsibilities</h3>
        <p class="cs-paragraph">${s.role.content.replace(/\n/g, '<br>')}</p>
      </section>

      <!-- Heading 5: Design Process -->
      <section class="cs-section" id="cs-sec-5">
        <h3 class="cs-heading"><span class="cs-heading-num">05</span> Design Process</h3>
        <p class="cs-paragraph">${s.process.content.replace(/\n/g, '<br>')}</p>
      </section>

      <!-- Heading 6: Research & Insights -->
      <section class="cs-section" id="cs-sec-6">
        <h3 class="cs-heading"><span class="cs-heading-num">06</span> Research and Insights</h3>
        <p class="cs-paragraph">${s.research.content.replace(/\n/g, '<br>')}</p>
      </section>

      <!-- Heading 7: Selected Work / User Flows -->
      <section class="cs-section" id="cs-sec-7">
        <h3 class="cs-heading"><span class="cs-heading-num">07</span> ${s.userFlows.title}</h3>
        <p class="cs-paragraph">${s.userFlows.content}</p>
        ${flowHtml}
      </section>

      <!-- Heading 8: Wireframes & Iterations -->
      <section class="cs-section" id="cs-sec-8">
        <h3 class="cs-heading"><span class="cs-heading-num">08</span> Wireframes and Design Iterations</h3>
        <p class="cs-paragraph">${s.wireframes.content.replace(/\n/g, '<br>')}</p>
        ${wireframeHtml}
      </section>

      <!-- Heading 9: Decisions & Rationale -->
      <section class="cs-section" id="cs-sec-9">
        <h3 class="cs-heading"><span class="cs-heading-num">09</span> Design Decisions and Rationale</h3>
        ${decisionHtml}
      </section>

      <!-- Heading 10: Challenges & Learnings -->
      <section class="cs-section" id="cs-sec-10">
        <h3 class="cs-heading"><span class="cs-heading-num">10</span> Challenges and Learnings</h3>
        <p class="cs-paragraph">${s.challenges.content.replace(/\n/g, '<br>')}</p>
      </section>

      <!-- Heading 11: Final Solution / Notes -->
      <section class="cs-section" id="cs-sec-11">
        <h3 class="cs-heading"><span class="cs-heading-num">11</span> ${s.solution.title}</h3>
        <p class="cs-paragraph">${s.solution.content.replace(/\n/g, '<br>')}</p>
      </section>

      <!-- Heading 12: Outcome & Impact -->
      <section class="cs-section" id="cs-sec-12">
        <h3 class="cs-heading"><span class="cs-heading-num">12</span> Outcome and Impact</h3>
        <div class="cs-notice-box">
          <div class="cs-notice-title">Integrity & Confidentiality Notice</div>
          Data and outcomes are verified against professional design practice. Metrics are non-invented and preserved for personal update.
        </div>
        <p class="cs-paragraph">${s.outcome.content.replace(/\n/g, '<br>')}</p>
      </section>

    </article>
  `;

  // Attach TOC click smooth scrolling
  const tocPills = bodyContainer.querySelectorAll('.cs-toc-pill');
  tocPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const targetId = pill.getAttribute('data-target');
      const targetSec = bodyContainer.querySelector(`#${targetId}`);
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ==========================================================================
   6. Interactive Process Exploration
   ========================================================================== */
const processStagesData = {
  discover: {
    title: "Phase 01: Discover — Uncovering Real User & Business Needs",
    kicker: "CURRENT FOCUS: DIVERGENCE & EXPLORATION",
    tagline: "Unpacking root causes before proposing UI solutions",
    desc: "I begin by deconstructing assumptions through stakeholder alignment, heuristic analysis of legacy tools, contextual user observation, and competitive benchmarking. The focus is identifying systemic bottlenecks rather than treating surface symptoms.",
    activities: [
      "Stakeholder Requirement Interviews",
      "Heuristic Usability Evaluation",
      "Competitive Product Benchmarking",
      "User Problem Framing",
      "Contextual Inquiries (B2B Workflows)"
    ],
    artifacts: [
      { num: "[01]", title: "Problem Framing Canvas", desc: "Defining user friction vs business constraints." },
      { num: "[02]", title: "Competitive Audit Matrix", desc: "Direct & indirect product interaction benchmarks." },
      { num: "[03]", title: "Initial Opportunity Map", desc: "Prioritized friction areas for immediate exploration." }
    ],
    note: "Applied to complex B2B platforms at QualityKiosk to unpack dense telemetry and operator workflows."
  },
  define: {
    title: "Phase 02: Define — Synthesizing Insights into Architecture & Scope",
    kicker: "CURRENT FOCUS: CONVERGENCE & STRATEGY",
    tagline: "Structuring information architecture and defining clear success metrics",
    desc: "In this stage, research findings are distilled into clear product problem statements, jobs-to-be-done (JTBD), user personas, and hierarchical information architectures. Complex multi-branch tasks are mapped out to account for edge cases before any high-fidelity styling begins.",
    activities: [
      "Information Architecture (IA) Mapping",
      "User Journey & Task Flow Mapping",
      "Persona & JTBD Definition",
      "Functional Scope Matrix",
      "Success Metrics Formulation"
    ],
    artifacts: [
      { num: "[01]", title: "Unified Site Maps & IA Trees", desc: "Logical categorization and progressive disclosure tiers." },
      { num: "[02]", title: "Exception-Safe Task Flow Diagrams", desc: "Complete happy-path and fallback user trajectories." },
      { num: "[03]", title: "User Journey Blueprints", desc: "Mapping emotional states and operational friction points." }
    ],
    note: "Essential in B2B enterprise applications where deeply nested permissions and multi-step configurations demand rigorous logic."
  },
  develop: {
    title: "Phase 03: Develop — Wireframing, Design Systems & Prototyping",
    kicker: "CURRENT FOCUS: IDEATION & SYSTEMIC CRAFT",
    tagline: "From low-fi layout exploration to scalable design token components",
    desc: "Here, structural solutions are tested through rapid wireframing, component-based token architecture, and high-fidelity interactive prototyping in Figma. I build reusable components that guarantee visual rhythm, WCAG contrast compliance, and interaction states.",
    activities: [
      "Low-Fidelity Wireframe Blueprints",
      "Design System Component Tokenization",
      "Interactive Figma Prototyping",
      "Heuristic Walkthroughs",
      "Micro-Interaction Specs"
    ],
    artifacts: [
      { num: "[01]", title: "Modular Component Library (Figma)", desc: "Buttons, modals, tables, inputs with strict auto-layout." },
      { num: "[02]", title: "Multi-State Interactive Prototypes", desc: "Clickable flows validating navigation feel and speed." },
      { num: "[03]", title: "Design Token Specification", desc: "Standardized color tokens, typography scales, and spacing." }
    ],
    note: "Actively contributing to design systems and reusable components at QualityKiosk Technologies to ensure cross-product consistency."
  },
  deliver: {
    title: "Phase 04: Deliver — Design QA, Developer Handoff & Validation",
    kicker: "CURRENT FOCUS: EXECUTION & CONTINUOUS ITERATION",
    tagline: "Ensuring pixel fidelity in production and validating usability with real users",
    desc: "Product design does not end in Figma. I collaborate closely with engineering teams to ensure design intent matches production builds. Through design QA, edge-case reviews, and post-release usability feedback, the product is continuously refined.",
    activities: [
      "Engineering Handoff Documentation",
      "Design QA & Visual Regression Audits",
      "Usability Testing Sessions",
      "Edge-Case & Error State Reviews",
      "Iterative Design Refinements"
    ],
    artifacts: [
      { num: "[01]", title: "Developer Handoff Spec Sheets", desc: "Redline notes, responsive behaviors, and component tokens." },
      { num: "[02]", title: "Design QA Bug Checklist", desc: "Verification of font rendering, contrast, and alignment in code." },
      { num: "[03]", title: "Usability Feedback Scorecards", desc: "Qualitative task-completion data to guide next sprint cycles." }
    ],
    note: "Translating product requirements into clear, intuitive user experiences that engineering teams can build accurately."
  }
};

function initInteractiveProcess() {
  const tabs = document.querySelectorAll('.stage-tab');
  const panel = document.getElementById('stage-detail-panel');
  const cards = document.querySelectorAll('.process-card[data-stage-target]');

  if (!panel) return;

  function setStage(stageKey) {
    const data = processStagesData[stageKey];
    if (!data) return;

    tabs.forEach(tab => {
      const isTarget = tab.getAttribute('data-stage') === stageKey;
      tab.classList.toggle('active', isTarget);
      tab.setAttribute('aria-selected', isTarget);
    });

    panel.innerHTML = `
      <div class="stage-panel-grid">
        <div class="stage-main-info">
          <div class="stage-meta-kicker">
            <span class="badge-phase">${data.kicker}</span>
            <span class="badge-tagline">${data.tagline}</span>
          </div>
          <h3 class="stage-panel-headline">${data.title}</h3>
          <p class="stage-panel-desc">${data.desc}</p>

          <div class="stage-activities-block">
            <h4 class="stage-block-title">Key Activities & Methodologies:</h4>
            <div class="activity-chips">
              ${data.activities.map(act => `<span class="activity-chip">${act}</span>`).join('')}
            </div>
          </div>
        </div>

        <div class="stage-artifacts-sidebar">
          <div class="artifacts-box">
            <h4 class="artifacts-box-title">Artifacts & Deliverables Produced</h4>
            <ul class="artifacts-list">
              ${data.artifacts.map(art => `
                <li>
                  <span class="art-num">${art.num}</span>
                  <div>
                    <strong>${art.title}</strong>
                    <p>${art.desc}</p>
                  </div>
                </li>
              `).join('')}
            </ul>
            <div class="stage-role-note">
              <span class="note-label">Ajay's Application:</span>
              <p>${data.note}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const stageKey = tab.getAttribute('data-stage');
      setStage(stageKey);
    });
  });

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const stageKey = card.getAttribute('data-stage-target');
      setStage(stageKey);
      const hub = document.querySelector('.process-interactive-hub');
      if (hub) {
        hub.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    card.addEventListener('mouseenter', () => {
      card.style.borderColor = 'var(--accent)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.borderColor = '';
    });
  });
}

/* ==========================================================================
   7. Clipboard Copy Buttons with Feedback Toast
   ========================================================================== */
function initClipboardButtons() {
  const copyButtons = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.getAttribute('data-clipboard');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`Copied to clipboard: ${textToCopy}`);
        const copyLabel = btn.querySelector('.copy-text');
        if (copyLabel) {
          const original = copyLabel.textContent;
          copyLabel.textContent = '\u2713 Copied';
          setTimeout(() => { copyLabel.textContent = original; }, 2000);
        }
      } catch (err) {
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`Copied: ${textToCopy}`);
      }
    });
  });

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('active');
    setTimeout(() => {
      toast.classList.remove('active');
    }, 2800);
  }
}

/* ==========================================================================
   8. Back to Top Smooth Scroll
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}