---
title: "AI is another layer of abstraction. That doesn't make engineers optional."
description: "There's real worry that software developers won't be needed for much longer. I think the job is moving up a level, not disappearing. But the analogy I lean on has a weak spot, and it changes what engineers, and the people who lead them, need to get good at."
date: 2026-12-10
kind: essay
series: Leading through it
draft: false
checklist: passed
---

Recently I've been talking to a lot of people about what AI means for software developers. Some of them are engineers, some lead engineering teams, and some are just watching from the outside. The same worry comes up again and again: are developers still going to be needed?

It's a fair question to ask. My team already has agents writing code, and I built this blog with one. So I've been trying to work out what I actually think, rather than what I'd like to be true.

My answer, as of today, is yes. Engineers are still needed. But the job is going to shift, and I think some of the things we've treated as the core of the craft are going to matter a lot less.

## We've done this before

The way I think about it is that AI is another layer of abstraction. We went from machine code to assembly, to languages like C, to languages much closer to how people think. Each step was supposed to put programmers out of work. Each time, software got cheaper to build, people wanted more of it, and more people ended up building it. Natural language is the next step on that ladder. It's a very big step, but it's in the same direction we've been heading for seventy years.

## Where the analogy breaks

I've been testing that idea with people, and there's one place where it doesn't hold up, and I think it's important.

When we moved from assembly to higher-level languages, we could stop reading assembly because we could trust the compiler. Give it the same input and you get the same output, every time. If something went wrong, it was almost always your code, not the compiler.

AI isn't like that. Ask it the same thing twice and you can get two different answers. It can produce code that looks completely right and isn't. Natural language is also much looser than any programming language. A lot of what makes code hard to write is deciding exactly what you mean, and you don't escape that by writing English instead.

I found this out first-hand building this blog. I [couldn't judge the code the agent wrote for me](/posts/i-couldnt-judge-the-code-an-agent-wrote-for-me/), because I'd never used the framework. Then I [ran three agents in parallel](/posts/three-agents-worked-in-parallel-i-didnt/) and hit a different problem. Even where I could follow the code, more of it was arriving than one person could properly review.

So the answer isn't simply "humans read every line". That doesn't scale now, and it will scale less as agents produce more. What replaces the trust we used to put in the compiler is verification: being clear about what "right" means before the agent starts, tests that pin it down, checks that fail loudly, and human review aimed at the parts that carry real risk. Engineers still need to be able to read code. But the bigger skill is designing how you'd know the code is right without reading all of it.

So I'd refine my own argument. Hand-crafting code is going to become a more niche skill. Verifying it isn't. If anything, it matters more, because there's going to be a lot more code, and much less of it written by someone you can ask why.

## What makes a great engineer isn't going away

When I think about the best engineers I've worked with, the thing that made them great was rarely how fast they typed or how much syntax they knew. It was:

- **Design.** Knowing how to break a problem down and shape a system so it can change later.
- **Problem-solving.** Working out what's actually wrong, not just what the error message says.
- **Context.** Understanding why the system is the way it is, what the users need, and what broke last time.
- **Trade-offs.** Knowing there's rarely one right answer, and being able to explain why you chose the one you did.
- **Security.** Thinking about how something could be misused, not only how it should be used.

Agents are already doing more than writing code. They draft plans, write specs and suggest designs. That doesn't make these skills less important. It makes them more important. An agent will happily produce a working solution to the wrong problem, or a neat design that ignores a constraint it was never told about. Someone has to notice.

When I surveyed my own team, about two-thirds said complex problem-solving was the hardest part of their job. It's worth being precise about which problems. Agents are getting good at the technical ones: a stubborn bug, a tricky piece of logic, a refactor across a large codebase. The problems they can't solve are the ones that live with users and inside the business. Working out what someone actually needs when they've asked for something else. Getting three teams to agree what "done" means. Knowing which constraint is real and which is just habit. Understanding the history that never got written down.

An agent only knows what it's told. Someone has to go and find out the rest, by talking to people, and that's where I'd expect engineers to spend more of their time.

## Is it actually making us faster?

It's easy to assume all of this is making teams dramatically faster. The evidence is less clear than the hype. In 2025, METR ran a [controlled study with experienced open-source developers](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) working on their own projects. With AI tools they took 19% longer, while believing they'd been about 20% faster.

That's one study, and the tools have improved a lot since. I don't read it as "AI doesn't help". I read it as a warning that how fast it feels isn't a measure. If agents move the bottleneck from writing code to specifying and verifying it, then counting how much code gets written tells you very little. What I care about is whether we're shipping the right things, safely, sooner. That's harder to measure, and it's the thing worth measuring.

## The bit that worries me

If I'm honest, my argument has a gap in it.

Most good engineers I know built their judgement by writing a lot of code. They got things wrong, debugged them, and slowly learned what good looks like. If hand-crafting code becomes niche, where does the next generation learn that?

There are already signs that entry-level roles are being squeezed. Some research points to a [noticeable drop in employment for younger software developers](https://spectrum.ieee.org/ai-impact-on-job-market), while hiring for more experienced engineers has held up. Others, like [LinkedIn's 2026 software engineering report](https://economicgraph.linkedin.com/content/dam/me/economicgraph/en-us/PDF/us-software-engineer-talent-landscape-2026.pdf), say it's too early to pin that on AI rather than on the wider economy. Either way, if we stop hiring junior engineers because agents can do junior work, we'll eventually run out of senior engineers.

I also want to be careful about the difference between "engineers are needed" and "the same number of engineers are needed, doing the same things". I believe the first. I'm much less sure about the second, and I don't think anyone honestly knows yet.

## What I'm doing about it

Saying the job is changing is the easy part. Here's what I'm actually doing about it.

I'm still taking on junior engineers, especially through apprenticeship schemes. Not as a cheaper way to get code written, but because it's the only way to have senior engineers in five years' time.

What has to change is how we train them. They'll use these tools from day one, so there's no point pretending they'll learn the way I did, by writing everything by hand first. The judgement they need has to come from somewhere else.

So we're going to sit them next to users. If the hardest problems sit with users and inside the business, that's where new engineers need to learn. Business context used to come slowly, picked up over years of tickets and conversations. I'd rather they get it early, and get it first-hand.

## Where I've landed, for now

So, as of today, this is where I am:

1. **Engineers are still needed.** AI is another layer of abstraction, and every previous layer grew the profession rather than ending it.
2. **Writing code by hand will become a more niche skill.** Verifying it, and knowing whether it's right, won't.
3. **The hardest problems sit with users and the business.** That's where agents help least, and where engineers will spend more of their time.
4. **We need to deliberately build judgement in new engineers.** It used to come for free from writing a lot of code. It won't any more.

The shift for developers is to move their attention away from the syntax and the craft of typing code, towards the areas where they already add the most value. Most good engineers are doing a lot of that already. They just need to do more of it.

This may change. Agents are already moving into planning and design, and the line between "writing the code" and "deciding what to build" is moving with them. If it moves far enough to change my answer, I'll write about that. But right now, I don't think the question is whether we need engineers. It's whether we're developing the right ones.
