# Course sales page requirements

## Purpose

Improve the [AI-Enhanced Coding page](https://www.playfulpython.com/ai-enhanced-coding/) so developers can judge the technical depth and engineering managers or learning and development teams can evaluate and book corporate training.

Use the [Maven FDE Masterclass](https://maven.com/pvergadia/fde-masterclass) as a reference for section order, detailed learning outcomes, instructor credibility and purchasing information. Adapt the purchase journey to team training. Follow the [Playful Python design system](../docs/DESIGN_SYSTEM.md) for visual presentation.

The central promise is that developers can use AI to deliver features faster while keeping an existing codebase readable, testable and maintainable. Demonstrate this through concrete engineering tasks. Introduce individual tools in the context of those tasks.

This document concerns course pages. Keep the [homepage requirements](../docs/REQUIREMENTS.md), other routes and existing member access unchanged.

## Confirmed design and authoring decisions

- Give every course a dedicated sales page within the Sunday Review design system. Use the existing typography, colour palette, illustration style, header and footer. Give the course promise, commercial details and enquiry action the strongest visual emphasis.
- Use one fixed structure for all courses. Keep all twelve sections below in the same order. The number of days, modules, outcomes and questions can vary. Do not build section switches or automatic hiding for this version.
- Use a shared `custom-course.hbs` template and one master Ghost snippet. Use an HTML card for booking and a Markdown card for learning outcomes. Render the content on the server and use theme CSS for layout.

## Authoring in Ghost

### Where each part lives

| Page element | Source |
| --- | --- |
| Course title, introductory promise and illustration | Ghost page title, custom excerpt and feature image |
| Booking panel | HTML card with semantic markup for the price, logistics and enquiry link |
| Engineering problem | Native headings and paragraphs |
| Learning outcomes | Markdown card with an H2, a numbered list of bold competencies and nested supporting bullets |
| Hands-on exercises | Native headings, text, images and links |
| Workshop agenda | Native day headings and one Ghost toggle card per module |
| Audience and team benefits | Native headings, text and lists |
| Instructor profile | Shared Handlebars partial |
| Testimonials | Native Ghost quotes with attribution |
| What's included | Native list and brochure link |
| Related articles | Ghost bookmark cards |
| FAQs | One Ghost toggle card per question |
| Closing enquiry action | Shared Handlebars partial |

### Creating a course

1. Create a Ghost page, select the Course template and add `#course`. Add `#homepage-course` only for homepage promotion.
2. Set the title, custom excerpt and feature image.
3. Insert the master course snippet once. It supplies the editable sections in order, including the booking and outcomes cards, headings, sample copy and example native cards. The template supplies the shared elements.
4. Replace the sample content. Preserve the booking HTML markup and CSS classes. Edit the nested Markdown list for outcomes. Duplicate native module or FAQ cards as needed.
5. Preview the complete page, check all twelve sections and links, and publish.

Keep course-specific information in Ghost. Put styling in the theme and keep scripts and inline styling out of the HTML cards. Updating the master snippet affects future insertions. Plan separate edits for existing pages when the snippet structure changes.

## Layout recommendations for the first prototype

- On desktop, pair the introduction and course illustration on the left with a sticky booking panel on the right. On mobile, stack the details below the introduction and try a sticky enquiry button that leaves content and keyboard focus visible.
- Add horizontal jump links to Overview, Outcomes, Curriculum, Instructor and FAQs. Keep them usable on narrow screens.
- Use a numbered, borderless two-column grid for outcomes and a static grid for testimonials. Stack both on small screens.
- Group curriculum toggles by day. Allow readers to open several modules or FAQ answers at once.
- Style related article bookmarks to match the homepage article presentation. Use a shared training enquiry form as the proposed destination for booking actions, with direct email available.

### Layout feasibility check

Prototype the booking panel and instructor placement before finalising the template. Ghost renders the page body as one `{{content}}` block. The booking card sits inside that block, while the hero and shared instructor partial come from the template. Verify that the panel can sit beside the hero and that the instructor appears between team benefits and testimonials in both visual and reading order. If the partial cannot occupy that position accessibly, review the placement or authoring choice before implementation. Avoid client-side rearrangement or parsing heading text.

### Local prototype decision

Ghost 6.85.1 renders a native divider as `<hr>`. Use nine dividers between the ten editable blocks. The template passes the access-checked body through Ghost’s `split` helper once and inserts the instructor before block seven. The accessibility tree preserves that position with CSS and scripting disabled. Keep the dividers intact and check this contract when upgrading Ghost. See [editor instructions](COURSE_EDITING.md).

Keep the desktop booking panel sticky with an internal scroll area on short screens. Let jump links wrap and keep both mobile actions in normal flow. A fixed mobile button covered the bottom 52 pixels at 320px. Use the existing course enquiry mailbox for both actions. Revisit a form when a submission destination is available.

## Page structure and suggested copy

Use the following reading order for every course. AI-Enhanced Coding supplies the example copy, exercises and module sequence. Confirm details with the instructor and replace all placeholders before publication. Supporting assets such as a brochure or video can be added later within the fixed sections.

### 1. Course introduction and booking details

Show a link back to the training catalogue, the course name as the single H1, an outcome-focused headline, a brief description and the instructor's name linked to their profile section.

> **AI-Enhanced Coding**
>
> Ship software faster with AI. Keep your codebase maintainable.
>
> A two-day, hands-on workshop for software engineering teams who want to get more out of GitHub Copilot, Cursor and Claude Code while maintaining their engineering standards.
>
> Learn how to use AI across the software development lifecycle, from understanding an unfamiliar codebase to implementing features, writing tests and reviewing pull requests.
>
> Taught by Siddharta Govindaraj

Provide a primary **Enquire about team training** action and a **View course outline** link to the agenda.

Place the commercial details together in a prominent panel.

| Detail | Content |
| --- | --- |
| Price | ₹1,80,000 + GST per batch |
| Duration | 2 days |
| Delivery | In person or online |
| Customisation | Available for teams |
| Level and prerequisites | Confirm required experience |
| Programming languages | Confirm languages used in labs |
| Batch size | Up to 20 participants |
| Lab licences | Supplied by the client |

Keep the panel visible while scrolling on wide screens where space permits. On small screens, place it in the reading flow directly after the introduction. Include a brochure download when available.

### 2. The engineering problem

Suggested heading — **Your team has access to AI coding tools. Are they getting the most out of them?**

> Getting an AI assistant to generate code is easy. Getting it to generate code that belongs in your codebase is considerably harder.

Illustrate the problem with situations the reader might recognise.

- A feature takes twenty minutes to generate and two hours to fix.
- An agent introduces a new abstraction when an existing utility would have done the job.
- Generated tests pass but miss the bugs that matter.
- A small change produces a pull request nobody wants to review.
- Developers repeatedly explain the project to their assistant.

Connect these examples to the workshop's emphasis on applying software engineering practices to AI-assisted development. Pair the section with an editorial illustration where appropriate.

### 3. What you'll learn

Use six numbered groups in a two-column desktop layout. Describe what participants will be able to do.

1. **Navigate unfamiliar codebases.** Map an application's architecture, trace a feature's execution and validate generated documentation.
2. **Plan features with AI.** Break requirements into tasks, compare designs and establish constraints before implementation.
3. **Work with coding agents.** Choose between chat, inline assistance and agents, provide relevant context and coordinate subagents.
4. **Maintain engineering quality.** Apply project conventions, spot unnecessary abstractions and refactor generated code.
5. **Test, debug and review code.** Identify edge cases, generate meaningful tests, investigate failures and review pull requests.
6. **Integrate AI into development workflows.** Connect external services through Model Context Protocol (MCP), work with GitHub and Jira and automate repetitive tasks.

### 4. Learn by doing

Highlight the [training catalogue's commitment](https://www.playfulpython.com/courses/) to spending at least 50% of workshop time on labs and interactive discussions once confirmed for this course.

Show three or four actual exercises. The following examples illustrate the desired level of detail.

| Proposed lab | Participant challenge |
| --- | --- |
| The unfamiliar repository | Explore a new project and explain how a feature works across the codebase. |
| The feature request | Turn a ticket into an implementation plan and work with an agent to deliver the change. |
| The troublesome pull request | Identify maintainability issues in generated code and improve the change. |
| The connected agent | Connect GitHub and Jira through MCP to automate a development task. |

Include a real exercise screenshot, sample repository or before-and-after code review that demonstrates the technical depth. Use material cleared for public sharing.

### 5. Workshop agenda

Organise the outline by day. Keep module titles visible and let readers expand each module for topics, a hands-on exercise and the skill they will practise. Confirm the proposed sequence against the actual teaching schedule.

| Day | Module | Topics |
| --- | --- | --- |
| 1 — Working with AI coding assistants | 01. Understanding the tools | Setup, GitHub Copilot, Cursor, Claude Code, chat and agent modes |
| 1 | 02. Understanding existing software | Code exploration, context, architecture and documentation |
| 1 | 03. Designing with AI | Requirements, implementation planning and design discussions |
| 1 | 04. Implementing features | Agentic development, incremental changes and coding conventions |
| 2 — Building reliable workflows | 05. Testing and debugging | Test generation, edge cases and failure investigation |
| 2 | 06. Engineering quality | Code review, refactoring, hallucinations and maintainability |
| 2 | 07. Connecting external tools | MCP, GitHub, Jira and workflow automation |
| 2 | 08. Advanced agent workflows | Subagents and multi-step coding tasks |

### 6. Who this is for and what teams gain

Present the two perspectives side by side on wide screens.

**Who this is for**

- Professional developers who want to use AI effectively on existing projects.
- Senior developers and technical leads establishing review and coding practices.
- Engineering teams adopting AI tools across their organisation.

**What your organisation gains**

- A shared approach to AI-assisted development and reviewing generated code.
- Practical ways to integrate AI into existing engineering workflows.
- An understanding of agent limitations and risks.
- A foundation for internal AI coding guidelines.

Describe intended benefits without promising unverified productivity gains.

### 7. Learn with Siddharta Govindaraj

Pair a photograph with a short first-person introduction. Explain how Siddharta's experience teaching software engineering informs the workshop. Discuss what changes in design and review when generating an implementation takes minutes.

Include verified credentials, relevant books, talks and training experience. Link to the About page, selected writing and LinkedIn. Use client names only with permission.

### 8. Participant testimonials

The instructor will add testimonials later. Keep editable quote slots in the draft. Obtain approved quotations and attribution before publication.

### 9. What's included

Explicitly list what the fee covers. Verify each item before including it.

- Live instruction, coding exercises, Q&A and technical discussions
- Workshop repositories, sample projects, slides and reference material
- Reusable prompts, agent configurations and code review checklists
- Technology stack customisation and any post-workshop support

Provide a downloadable brochure for internal circulation and procurement when ready. Keep its pricing, scope and booking details consistent with the page.

### 10. Get a taste of the workshop

Feature three relevant Playful Python articles on coding agents, generated code quality and MCP or developer tooling. Optionally add a short recording of an actual exercise. Let readers assess teaching style and technical depth before contacting the instructor.

### 11. Frequently asked questions

Use expandable questions with concise, verified answers. Cover the following purchasing and participation concerns.

- What does the fee cover, and how many people can attend?
- Are travel and accommodation included?
- Can the workshop take place at our office?
- What programming experience and prior AI experience do participants need?
- Which languages are used? Can the exercises reflect our technology stack?
- What software must participants install beforehand?
- Which paid subscriptions are required? Can we use enterprise-approved tools?
- Will participants need to share proprietary source code?
- What materials and support are available afterwards?

### 12. Enquiries and bookings

Suggested closing copy:

> **Bring AI-Enhanced Coding to your team**
>
> Tell me about your engineering team, the technologies you use and what you'd like to achieve with AI-assisted development. We can tailor the workshop to your team's experience, tools and development practices.

Use **Request a training proposal** as the closing action. Route it and the introductory enquiry action to the same booking process. Retain the existing direct email option and identify Silver Stripe Software Pvt Ltd as the training provider.

If adding a short enquiry form, collect name, work email, organisation, approximate team size and preferred dates. Provide clear submission, error and retry states. Offer **Schedule a conversation** only if a working scheduling link is available.

## Presentation and Ghost implementation

- Use editorial typography, generous spacing, subtle dividers, occasional tinted backgrounds and distinctive Playful Python illustrations. Reserve the strongest visual emphasis for the course promise and booking panel.
- Preserve the existing public course URL. Apply the template only to designated course pages.
- Stack columns in reading order on narrow screens. Keep prices, headings and actions readable without horizontal scrolling.
- Use semantic headings, descriptive links, visible keyboard focus and keyboard-accessible disclosures. Keep the outline and email contact accessible without JavaScript.

## Suggested delivery order

1. **Copy and booking essentials.** Rewrite the introduction, clarify pricing, add prominent enquiry actions and introduce the instructor.
2. **Learning experience.** Confirm real labs, group outcomes, organise the agenda and answer corporate purchasing questions.
3. **Supporting evidence.** Add approved testimonials, article previews and a downloadable brochure.
4. **Reusable presentation.** Build and verify the shared Ghost course template. Add a recorded sample lesson when available.

## Acceptance checks

- Create a second course from the same snippet with a different duration. Verify all twelve sections appear once, in order, without template changes or duplicated shared content.
- Disable JavaScript and confirm the booking details, outcomes, agenda, FAQs and contact information remain readable and usable. Check the reading order independently of CSS positioning.

- A visitor can identify the audience, outcome, instructor, duration, delivery options, price basis and enquiry path from the opening section.
- A developer can find concrete exercises, technical prerequisites and the progression across both days.
- A training buyer can determine what is included, which costs are extra, what licences are needed and how to request a proposal.
- All claims, examples, testimonials and commercial details match the actual offering. No proposed details or empty sections appear as published facts.
- Test the agenda, FAQs, enquiry actions, email, article links and available downloads. Verify any form through an isolated test destination.
- Review at 320, 390, 768, 1024 and 1440 px. Check reading order, wrapping, sticky panel behaviour, keyboard navigation and focus visibility.
- Confirm editors can update course details in Ghost without a theme rebuild. Verify the homepage, unrelated routes and member access remain unchanged.
