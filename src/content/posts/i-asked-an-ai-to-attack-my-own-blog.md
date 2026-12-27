---
title: "I asked an AI to attack my own blog"
description: "Attackers are using AI to find familiar weaknesses faster. I'm not a security expert, so I tried an AI penetration-testing tool on this site to see whether it could help someone like me defend."
kind: build-log
series: Building with agents
date: 2026-12-27
draft: false
checklist: passed
---

In November the UK's National Cyber Security Centre reported a [marked rise in AI-assisted attacks](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks). Attackers are using AI agents to drive ordinary hacking tools, many of them originally built for legitimate security testing. What they're going after isn't new. It's the familiar stuff: passwords and keys left in code, badly configured systems, weak logins. The threat has changed in speed, not in kind.

I'm not a security expert. I lead a technology team, I take security seriously, and I'd never run a penetration test, where you attack your own systems, with permission, to find the weaknesses before someone else does. So when I heard about [Strix](https://github.com/usestrix/strix), an open-source AI tool that does exactly that, I wanted to try it. If attackers are pointing tools like this at everyone, I'd rather point one at myself first.

## My claim

The AI pentester was useful, but it was the weakest of the three checks I ran. It answered "can this be broken into right now?" well. It didn't ask "how bad would it be if something I rely on went wrong?" A free, non-AI tool did that better. No single tool covered everything. Layers did.

One small test on one small site can't prove that. But it's what I saw, so here's the evidence.

## The setup

This blog is deliberately simple. It's a set of static pages on GitHub Pages, with no logins, forms, database or server code. That gives an attacker very little to work with, and it shapes everything that follows.

Strix runs a team of AI agents in a sealed-off sandbox on my laptop, using whichever AI model you give it. I paid for OpenAI models by usage. Claude Code, the coding agent I build this blog with, ran the scans and helped me read the reports.

I kept it cheap on purpose: small models, a $5 cap per run, and the quickest scan mode.

## My first mistake came before any scanning

To connect Strix to a model I needed an API key, which is effectively a password for a paid account. I pasted mine straight into the chat with my coding agent, moments after it had told me not to.

I revoked it the same day. But it's worth saying plainly, because exposed credentials are exactly what the NCSC says these AI tools hunt for. Security failures don't usually start with a clever attacker. They start with someone in a hurry. This time, that was me.

## Run one: zero vulnerabilities, and zero checking

The first run got through its $5 budget in about three and a half minutes and stopped.

The headline result: **0 vulnerabilities**.

The coverage report told a different story. Strix had split the work across four agents. Three recorded nothing at all, and the fourth noted the budget ran out before it started. Nothing had been checked. The clean result just meant it hadn't looked.

If I could pass on one lesson, it's this. A clean headline isn't a clean bill of health. Always ask what was actually checked.

## What it found when it did run

For the second run I used a cheaper model and a slimmed-down copy of the code. It finished properly in about seven minutes, for $0.77.

It checked eight things, including whether unpublished drafts could leak, whether anything could be slipped into my pages, and whether a crafted web address could pull up content it shouldn't. It found nothing it could exploit. Its summary was that this is "a static publishing pipeline, not a mutable web application": there's nothing for the usual attacks to grab hold of.

The reasoning impressed me. It spotted a known flaw in one of the software packages the site depends on, then ruled it out, because that package only ever reads my own posts, never anything a visitor sends. A standard free check had flagged the same package as "high" risk without that context. I patched it anyway.

A later scan of the live site, for $0.27, confirmed no drafts or source code were exposed.

## What it missed

For a site like this, the realistic risk isn't the pages. It's the supply chain: the packages the site is built from, and the automated pipeline that builds and publishes it. That's where some of the biggest real-world attacks of the past two years happened. Attackers [quietly swapped the code behind popular pipeline components](https://socket.dev/blog/hardening-github-actions-against-outside-threats), and a self-spreading worm [stole thousands of secrets from build pipelines](https://securitylabs.datadoghq.com/articles/learnings-from-recent-npm-compromises/) through compromised packages.

Strix's first proper scan didn't look at my pipeline at all. So I went through it with Claude Code, and we found four gaps:

1. It pulled in outside components by a label that can be moved to point at different code, rather than by a fixed fingerprint that can't.
2. Permission to publish the site was given to every step, including the ones running other people's code, when only the last step needed it.
3. An access token was left lying around for every step to use.
4. Nothing made brand-new package releases wait a few days, which is the window when poisoned packages usually get caught.

None of these were holes anyone was exploiting. They're about limiting the damage if something upstream goes wrong.

Then I ran a blind test: Strix pointed only at the pipeline, without being told what we'd found. It found one of the four. It described the over-broad publishing permission as "minimal".

After I'd fixed all four, I ran it again, and it praised every fix. It recognised good practice when it saw it. It just didn't treat the absence of it as a problem.

To be fair to it, it caught me out too. One of my reasons for a fix turned out to be stronger than the facts, and Strix checked and showed me why. The fix still made sense. My justification needed work.

## The free tool that beat us both

Next I tried [zizmor](https://docs.zizmor.sh), a free tool that checks automated pipelines for security problems. It isn't AI. It ran in seconds, found all four gaps, and told me I'd got one fix wrong: I'd set a five-day wait on new releases, and it recommends at least seven.

It now runs on every change to the site, and nothing goes live if it fails. The most useful security tool in this whole exercise cost nothing, and it wasn't AI.

Tightening things up also broke something. When I restricted my pipeline to approved components, the next publish failed: a component I relied on secretly depended on three others I'd never heard of. The live site was fine, but it was a dependency I didn't know I had. I replaced it with simpler steps. Hardening surfaces things like this. That's the point, but expect something to break the first time.

## What I changed

No single tool covered everything, so I ended up with layers:

- **What the site is built from:** automatic updates, with a seven-day wait on anything brand new.
- **The pipeline:** components pinned to fixed versions, each step given only the access it needs, and only approved components allowed.
- **Automatic checks:** zizmor on every change, blocking anything that fails.
- **The live site:** a rule telling browsers to only run code from my own site, and the analytics script now served from here rather than from a third party. My hosting can't send some standard protections, so those would need extra infrastructure.
- **Process:** the publishing checklist this blog already had. The scans confirmed it works.
- **Judgement:** an AI scan when something significant changes, and a person reading what it covered, not just the headline.

## What this test can't tell you

This was a small, cheap trial.

- **There was very little to attack.** A service with logins, an API and real data would be a very different test.
- **The models were small and the budget was low.** I spent about $6.56 in total, $5 of it on the run that checked nothing. Bigger models and deeper scans might do better.
- **Each test ran once.** AI tools don't give the same answer every time.
- **It isn't a professional assessment.** Research on these tools reports the same weakness I saw: they [miss real issues](https://arxiv.org/html/2605.10834v1), and can mistake a plausible argument for proof.
- **AI was checking AI.** A coding agent ran the tests and helped me read them. It was useful, and it got things wrong too.

## What a leader should do about it

This is what I'd take from one small test:

1. **Ask what was checked, not just what was found.** A clean report from any tool, AI or not, only means something alongside its coverage.
2. **Layer your defences and fit them to what you actually run.** There's no one-size-fits-all. For me, the boring, free, purpose-built check did more than the clever one.
3. **Use AI where it's strong.** It was good at judging whether something was really exploitable, and at explaining findings to a non-expert. The most valuable AI here wasn't the pentester. It was having an assistant explain each finding, question my assumptions and make the fixes with me.
4. **Put engineers and security people in the same room.** The NCSC's advice is to get the fundamentals right first, and a lot of those fundamentals live in the code and pipelines engineers own. This is moving faster than either discipline can keep up with alone.

AI hasn't changed what attackers go after, so far. It has changed how fast they get there, and that's a reason to tighten the basics, not to wait for a smarter tool.

## What I don't know yet

This was one person, one simple site and a few dollars of AI. I don't know how these tools perform on a real service with real data, or how much a bigger model changes the picture. So I'm doing the obvious thing next: asking someone who does this for a living to tell me what I missed.

## Sources

- NCSC, [Familiar weaknesses, exploited faster: defending against agentic cyber attacks](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks), November 2026
- NCSC, [Annual Review 2026](https://www.ncsc.gov.uk/collection/annual-review-2026/understanding-threat/decade-cyber-threat)
- GitHub, [Strengthening supply chain security: preparing for the next malware campaign](https://github.blog/security/supply-chain-security/strengthening-supply-chain-security-preparing-for-the-next-malware-campaign/)
- Datadog Security Labs, [Learnings from recent npm compromises](https://securitylabs.datadoghq.com/articles/learnings-from-recent-npm-compromises/)
- Socket, [Hardening GitHub Actions against outside threats](https://socket.dev/blog/hardening-github-actions-against-outside-threats)
- [From Controlled to the Wild: Evaluation of Pentesting Agents for the Real-World](https://arxiv.org/html/2605.10834v1)
- Tools: [Strix](https://github.com/usestrix/strix) and [zizmor](https://docs.zizmor.sh)
