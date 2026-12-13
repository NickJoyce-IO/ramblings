---
title: "AI hasn't killed SaaS. It's moved the line between build and buy."
description: "There's a lot of talk that agentic development means the end of SaaS. I don't think it does. But the floor for building has gone up, and it should change how we weigh up our options."
date: 2026-12-13
kind: essay
series: Leading through it
draft: false
checklist: passed
---

There's a lot of talk at the moment that SaaS is finished. The latest round, the ["SaaS-pocalypse"](https://www.linkedin.com/posts/keithrichman_a-databricks-employee-says-the-saas-pocalypse-share-7537218528488083456-VFxu/), was sparked by someone at Databricks saying their customers are using agentic development to build the apps they need, rather than buying them. At the same time, some of the biggest SaaS vendors are starting to charge for the AI their customers use, on top of the licences they already pay for.

I don't think SaaS is finished. But I do think something real has changed. The floor for building has gone up. Things that were never worth building yourself now can be, and I think that should change how we write our architecture decisions and options appraisals.

## What's changed

The three things that used to stop organisations building their own software were time, cost and expertise. Agentic development lowers all three. How much faster it makes a team is harder to pin down than the hype suggests, and it often feels faster than it is. But the change is real. When I [ran three agents in parallel](/posts/three-agents-worked-in-parallel-i-didnt/), around an hour of work would have taken me about a week on my own. And a team with agents can work in languages and frameworks it doesn't know well.

Buying has also got harder to predict. Per-seat licences are now being joined by charges for AI usage, and the vendor sets that price. Building isn't free of that either: you pay for AI tokens and hosting, and someone else sets those prices too. But you control how much you use, and you're not paying a vendor's margin on top. When you buy, more and more of your costs are someone else's decision.

And customising bought software has always been expensive. You either change your process to fit the product, or you pay to change the product. Building lets the software fit the work.

Even when you still buy, being able to build changes the conversation. A vendor prices differently at renewal when it knows you have a credible alternative.

## What hasn't changed

This is where "SaaS is dead" falls down.

**Writing the code was always the cheap part.** Most of what software costs comes after it's built: patching, upgrades, security fixes, accessibility, support, and keeping the knowledge in the team. Agents cut the cost of building far more than the cost of running. If you build more without making it cheaper to run, you're just creating liabilities faster.

**Buying software also buys accountability.** For payroll, finance or HR, you're paying someone else to keep up with changing rules, hold the certifications and be on call at 3am. That doesn't get cheaper because code does.

**Reliability and security become yours.** A SaaS vendor gives you an uptime commitment, a security team and someone else's incident response. Build it, and all of that is on you.

**Building on a platform is still buying.** When a platform vendor tells you to build your own apps, they mean build them on their platform. You haven't escaped a vendor. You've swapped lock-in to an app for lock-in to a platform. That might be the right trade, but it's still a trade.

**We've heard this before.** Business users building their own apps with agents sounds a lot like the low-code promise I wrote about in [AI is another layer of abstraction](/posts/ai-is-another-layer-of-abstraction/). Last time, it left a lot of organisations with apps nobody supported and data nobody governed.

**Someone has to understand what you built.** I [couldn't judge the code an agent wrote for this blog](/posts/i-couldnt-judge-the-code-an-agent-wrote-for-me/). An enterprise app that nobody in the team really understands is a risk, whether a person or an agent wrote it.

## A decision we made recently

We've been through this ourselves. The kind of work where we'd normally reach for a SaaS product with workflow built in came up again. But building on that product wasn't giving us the returns we expected. It cost more than we wanted, and very little of what we built on it could be reused anywhere else.

So we decided to build the functionality ourselves. And we used it as the chance to build something bigger: our own framework for apps like it in the future. We haven't written our own tools. The framework is our own standards, configuration and templates, built on standard open-source tools: how we lint, how we test, how code moves through CI/CD, how we version releases, and the other things every app needs.

That changes the maths. Each time we build something now, we're not just paying for one app. We're investing in the framework, and the next app starts from a better place than the last one did.

It also answers the biggest objection to building, which is the cost of running it. A shared framework is how you make running cheaper, not just building. Every app follows the same conventions, so it's easier to support, easier to patch, and easier for someone new to pick up.

The framework isn't free, though. It's something we own now too, and it needs upgrading, supporting and funding like any other product. What makes it work for us is that an internal team owns it. That team costs less than the contractors we'd otherwise rely on, but it's still a real, ongoing cost, and an appraisal has to count it.

It's also another reason to keep growing our own engineers. Building in-house only works if you have people who can own what you build, which is part of why [we're still taking on junior engineers through apprenticeships](/posts/ai-is-another-layer-of-abstraction/#what-im-doing-about-it).

The framework is our answer to the sprawl problem too. If anyone can build an app with an agent, the framework is the supported route they build it on. Apps built that way can be supported, patched and handed over. Apps built outside it are the ones that become tomorrow's problem.

And it should also be what agents need. Agents do their best work in a codebase with clear conventions, strict linting and good tests. The framework gives them guardrails, and it gives us a way to check what they produce. It's the verification I argued for in the abstraction essay, built into how we work rather than bolted on at the end.

## Where I'd now draw the line

The line has moved, but not evenly.

- **Now worth building:** workflow and process apps, integrations, internal tools, and anything specific to how your organisation works. Especially if you can build it on your own framework, and have a team that can own it.
- **Still worth buying:** core systems of record, heavily regulated areas, and commodity tools where the vendor carries the risk.
- **The growing middle:** buy the platform and the data, and build thin apps on top.

## What I'd change in an options appraisal

If the line has moved, the way we weigh up options should move with it. These are the things I'd add:

1. **Cost the whole life, not the build.** Five years of running, patching and supporting it, not just getting it live.
2. **Ask whether you can own it.** The skills, the people who'll still understand it in two years, its security, and who gets called when it breaks.
3. **Count what it adds to your foundations, and what they cost.** Does building this make the next thing cheaper? If it builds on a shared framework, that's real value an appraisal usually misses. So is the cost of keeping that framework going.
4. **Score the vendor's pricing risk.** Especially usage-based AI charges you don't control.
5. **Score the cost of leaving.** Platform lock-in counts, not just app lock-in.
6. **Name an owner and a review date.** Every app you build needs someone accountable for it, and a date when someone decides whether to keep it, replace it or retire it.

## Where I've landed, for now

SaaS isn't dead. But the easy default to buy is. For a lot of the work we used to buy without a second thought, building is now a real option, and sometimes the better one.

The catch is that building only pays off if you can own what you build. The organisations that do well from this won't be the ones that build the most. They'll be the ones that invest in the foundations that make building, and running, cheaper every time.
