# Playful Python redesign strategy

## Positioning

Make Playful Python a developer publication led by Siddharta Govindaraj. Readers should see how he solves a real problem before deciding whether to subscribe or bring him in to train a team. Use the newsletter to build a returning audience, the public archive to answer specific questions, and workshops to offer guided practice.

The [homepage](https://www.playfulpython.com/) currently repeats the lead stories in the feed. The filter strip gives internal series names the same prominence as broad topics. The footer invites subscriptions without showing what an issue teaches. Meanwhile, [the training catalog](https://www.playfulpython.com/courses/) has a strong differentiator worth surfacing earlier. At least half the workshop time goes to labs and discussion.

## Proposed homepage, in reading order

| Area | Reader experience | Primary action |
| --- | --- | --- |
| Header | Playful Python · Python · AI · Newsletter · AI training · About · Search | Subscribe or open account |
| Introduction | Author, editorial promise and a single email field alongside a real issue preview | Get the newsletter |
| Latest writing | Three distinct articles with topic, date, title and one sentence about the problem solved | Read an article |
| Learning paths | Two curated columns, Python and AI, with a starting point and a sequence in each | Follow a path |
| Team training | One practical workshop outcome, the lab format and three course families | Choose a workshop |
| Archive | Compact chronological list with ordinary links to older pages | Browse older writing |

**Suggested introduction**

> # Practical Python and AI for developers
>
> I’m Siddharta Govindaraj. I write about the Python features I use, the AI tools I test, and what happens when I run them on my own hardware.
>
> [Email address] [Get the newsletter]  
> Read a sample → [Running AI Models Locally](https://www.playfulpython.com/running-models-locally/)

Use an actual sent edition for the sample if that article was web-only. Avoid a frequency promise until the schedule is reliable. For signed-in subscribers, collapse the introduction into “Latest from Siddharta” with the newest issue and links to the archive and newsletter preferences. Check newsletter status separately from account membership.

Replace the fixed desktop rail with a compact horizontal header to give the writing more room. On phones, keep training reachable from the header and stack the introduction, form and preview. Keep the current type families, light and dark schemes, and 46rem reading width. Use a single accent for the main action. Give illustrations, terminal output and diagrams room to stand alone with titles on a solid background. Remove repeated author portraits from single-author lists.

## Newsletter and article experience

- Give the newsletter a permanent landing page with the promise, author credentials, three representative issues and signup. Link to it from the header. Show clear confirmation, failure and retry states.
- Start articles with the specific question, author, publication date, meaningful revision date and a short answer. Let readers reach the first useful paragraph without scrolling past a large decorative cover.
- For a tutorial, show prerequisites, runnable code, expected output and one failure mode. Preserve indentation, keyboard-accessible copy controls and horizontal scrolling inside code blocks.
- Finish with one relevant next step. For a Python explainer, offer the next lesson and a signup invitation. For a workshop-related article, feature the matched workshop and keep newsletter signup secondary. Avoid a second pitch immediately in the footer.
- Build the emails in Ghost’s newsletter editor. The web theme controls the site experience. For each issue, open with a problem, show a worked example, give the reader a small experiment and link to the permanent article. Weekly or monthly cadence is an editorial decision.

## Connect articles to training

Use [Courses](https://www.playfulpython.com/courses/) as a decision page. Organize it around three tasks. Show who each course serves, what participants build and which experience level fits. Make the individual page the destination from a relevant tutorial.

| Reader task | Suggested article context | Existing catalog targets |
| --- | --- | --- |
| Work with a coding assistant | Using Pi to change a Python project | [AI-Enhanced Coding](/ai-enhanced-coding/) |
| Build a document Q&A system | First retrieval pipeline, then retrieval quality | [Introduction to RAG](/intro-rag/) · [RAG Deep Dive](/rag-deep-dive/) |
| Build an agent that uses tools | First tool call, then multi-step behavior | [Introduction to Agentic Applications](/intro-agentic/) · [Agentic Deep Dive](/agentic-deep-dive/) |

These site-relative paths come from the local Ghost Courses page. Verify each published URL before enabling links. Only AI-Enhanced Coding appeared as a published individual page in the local snapshot. Fall back to the catalog if a destination is unavailable.

On each detail page, lead with a concrete lab, audience and prerequisites. Follow with outcomes, duration, delivery format, a sample exercise, instructor background and one inquiry action such as “Ask about training for my team”. Use actual course materials and verified testimonials. Link back to a free lesson. Let the editor select the related course via an internal Ghost tag so a general AI mention does not trigger an irrelevant promotion.

## Search and AI discovery

Start with two editorial hubs linked from every page. Reuse existing URLs where they already serve the topic. Each hub should explain the scope, offer an ordered reading path, and link to recent work. Keep granular tags for archives and give public series readable names.

- **Python** — start with positional and keyword arguments, then functions and decorators. Give deeper material on abstractions and data structures its own sequence.
- **AI** — start with local inference, the Qwen hardware walkthrough and the Pi coding agent. Separate running models from building retrieval systems and agents. Add missing tutorials before advertising a complete sequence.

Use the [local models article](https://www.playfulpython.com/running-models-locally/) as the pilot. Put the tested GPU, VRAM, model variant, quantization and software versions together in an HTML table where known. Separate observed results from estimates. Include commands and measured output, then link to the next setup step. These details give readers a reason to cite the original experiment.

**Technical priorities**

1. Render core navigation, topic links, course destinations and article text in the initial HTML. The current sidebar menu takes its items from JavaScript. Provide ordinary anchor links even when scripts fail.
2. Keep page-number URLs and visible previous/next anchors on archives. Enhance those links with Load More. Test the path to an older article with JavaScript disabled.
3. Preserve Ghost’s `ghost_head`. Inspect rendered titles, descriptions, canonicals, author identity and structured data before adding markup. Keep a single descriptive H1 and logical H2/H3 sections. Update the homepage metadata to mention both Python and AI.
4. Audit the production sitemap, redirects, robots rules and CDN access for public articles and course pages. Preserve existing article URLs. Check indexing in Search Console. Keep member-only content protected.

Google’s [generative search guidance](https://developers.google.com/search/docs/appearance/ai-features) emphasizes original, accessible content. No special markup guarantees inclusion or ranking. Evaluate each search service separately.

## Rollout and measurement

| Order | Ship together | Measure |
| --- | --- | --- |
| 1 | Baseline, header, homepage, newsletter landing page and article signup | Confirmed new subscriptions per 1,000 eligible visits, sample clicks and returning readers |
| 2 | Course catalog, verified detail links and contextual article invitations | Article-to-course clicks, inquiry submissions and qualified team leads by course |
| 3 | Python and AI hubs, archive navigation and updated pilot tutorials | Indexed pages, non-brand impressions and clicks by topic, AI referrals and cited URLs |

Record four weeks of baseline data where available. Compare similar publishing periods and separate mobile from desktop. Track form submissions separately from confirmations. For AI visibility, repeat a small set of specific questions monthly, record which pages are cited and note the service and date. Treat those checks as samples. Referrals alone miss answers that generate no click.
