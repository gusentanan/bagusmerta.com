---
id: 9
title: "Running paid ads like an engineer"
description: "Part 2 of my notes on building small B2C apps. A creative testing loop, budgets that tell skill from luck, and where ad ideas come from."
date: 2026-12-11
slug: "running-paid-ads-like-an-engineer"
banner: "./images/blog-9/running-paid-ads-like-an-engineer.jpg"
readCount: "6 min read"
tags: [ "business", "marketing" ]
---

> **B2C app notes, part 2 of 4.** Previous: [Distribution is the product](/blog/distribution-is-the-product). Next: [Pricing, paywalls and cash flow](/blog/pricing-paywalls-and-cash-flow), [Small apps, many shots](/blog/small-apps-many-shots).

[Part 1](/blog/distribution-is-the-product) covered the math to do before spending. This part covers running the ads. I'm writing it as a loop I can follow, because the ad platforms reward process more than clever one-offs.

## TL;DR

- Test new creatives in their own campaign, separate from the one that scales.
- Spend 2 to 3x your target CAC on a test before judging it. Less than that and you're reading noise.
- Kill ads early on clear signals. Move winners into a scaling campaign with a bid cap.
- The bottleneck is how many different creatives you have, not how good one creative is.
- Match the message to how aware the viewer already is of their problem.

## The testing loop

The loop has three steps:

1. **Launch.** Put each new creative into a test campaign with a small fixed budget.
2. **Judge.** After a few thousand impressions, kill anything with a weak click-through rate and no sales.
3. **Promote.** Move the winners into a scaling campaign and give it as much budget as it can spend profitably.

Repeat every day, or more often if you can.

### Why tests need their own campaign

On a small budget, the platform's algorithm puts almost all spend on the first ad that looks half-decent. The other creatives barely get shown, so you never learn whether they work.

Letting the algorithm pick from many ads only works when the budget is large enough for every ad to get real delivery. Until then, test separately and pause ads by hand.

### How much to spend before judging

A rule I want to remember: **give each test 2 to 3x your target CAC.**

Sales from ads are rare, random events. If your target CAC is $20 and you stop a test after $10, zero sales tells you almost nothing. After $50 or $60, zero sales is real information.

This comes from basic probability. Rare events follow a Poisson distribution, and you need enough expected events before an observed zero is unlikely by chance.

### Protect margin while scaling

In the scaling campaign, set a **bid cap** or cost cap at your target CAC.

You may not spend the whole daily budget. That's fine. The cap keeps margin intact, and you don't wake up to a bad night.

### Small settings that matter

- Exclude placements that bring low-quality traffic. On Meta, check whether Audience Network is helping or hurting your conversion quality.
- Watch payday and long weekends. In Indonesia, sales often jump around payday even when ads get more expensive.
- Expect slow mornings at the start of the week and better results when people are scrolling at lunch and in the evening.

## Creative volume is the real bottleneck

When the platform stops spending your budget, the usual cause is a lack of variety. The algorithm has run out of people it thinks your current ads will convert.

The fix is more *different* ads, not more polish on one ad:

- a new persona, meaning a different kind of buyer;
- a new angle, meaning a different reason to buy;
- a new format, such as static, motion, talking head or demo.

Cheap creatives in quantity beat a single expensive one. A batch of fifty quick static ads often finds a winner faster than a week of polishing one video.

Large direct-to-consumer brands produce hundreds of creatives a day. Agencies find new concepts and an in-house team iterates on the ones that work. A solo builder can't match that, but AI tools close a lot of the gap.

### Motion ads

When a static ad wins, make an animated version of it. Motion ads cost much less than video, fight ad fatigue, and are easy to generate in bulk.

## Where ad ideas come from

### The awareness × desire grid

Eugene Schwartz's *Breakthrough Advertising* describes five stages of buyer awareness, from completely unaware to most aware. Drew Eric Whitman's *Cashvertising* lists eight core human desires, which he calls the "Life Force 8".

Cross the two lists and each cell is an ad concept:

```
stage:  problem-aware
desire: social approval
ad:     "You're not the only one
        who feels invisible in
        group photos."
```

### Match the message to awareness

An ad written for people who already know their problem fails on people who don't. If an ad converts well with one group and terribly with another, check awareness before blaming the creative.

The same product can convert very differently by gender and by country. Test each market as its own experiment.

### Pick the audience with money, not the one that looks like you

It's tempting to sell to people like yourself. Instead, pick the segment with:

- money to spend;
- cheaper ads;
- less competition;
- fewer refunds.

Ads aimed at groups that brands rarely target are often cheaper.

### Steal from what already went viral

- Look at short videos that went viral in your niche in the last two weeks and build ads on those topics.
- Daily online arguments and memes make good premises for ads.
- Keep a swipe file of hooks that worked.

### Make people feel something

The best ads make the viewer feel understood. Sometimes that means saying something mainstream brands won't say.

This part needs empathy and research into what your audience wants, fears and believes. AI can produce a decent ad. Human taste and real research are what make a great one.

## Hooks and organic content

The same skills carry over to organic video:

- **Hook.** Write it for the first 3 seconds. Most viewers decide there.
- **Script.** Structure it for retention, then check the retention curve.
- **Metrics.** Optimize shares, saves and follows per view. Raw views reward rage-bait.
- **Process.** Keep one structure, change one thing, and test again.
- **Volume.** Expect power-law results. Most posts flop and a few take off, so post a lot.

Message-market fit matters as much as product-market fit. People need to picture themselves after using the product.

## Iterate faster than feels reasonable

The fastest gains come from the speed of the loop, not from any single insight.

Checking analytics and swapping creatives once a week is slow. Doing it daily is much better. Doing it every few hours during a launch compresses months of learning into days.

## Try this

- Set up one test campaign and one scaling campaign. Write down your kill rule and your test budget (2 to 3x CAC).
- Fill in a small awareness × desire grid for your product and turn five cells into ads.
- Make ten cheap creatives across at least three personas before you polish any of them.
- Next post: [pricing, paywalls and cash flow](/blog/pricing-paywalls-and-cash-flow).
