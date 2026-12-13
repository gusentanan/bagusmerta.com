---
id: 8
title: "Distribution is the product"
description: "Part 1 of my notes on building small B2C apps that make money. Why paid ads matter, and the math to do before spending anything."
date: 2026-12-10
slug: "distribution-is-the-product"
banner: "./images/blog-8/distribution-is-the-product.jpg"
readCount: "5 min read"
tags: [ "business", "marketing" ]
---

> **B2C app notes, part 1 of 4.** Part 1 is this post. Next: [Running paid ads like an engineer](/blog/running-paid-ads-like-an-engineer), [Pricing, paywalls and cash flow](/blog/pricing-paywalls-and-cash-flow), [Small apps, many shots](/blog/small-apps-many-shots).

I'm a mobile engineer. For years I thought the hard part of an app was the app. I've been studying how small, profitable consumer apps actually make money, and the answer keeps coming back to distribution.

These are my notes, written so I can reread them on my phone. The numbers in examples are round and made up so the arithmetic is easy to follow.

## TL;DR

- Most builders avoid paid ads. That's exactly why ads are an opening.
- Paid traffic is predictable. Organic traffic is a lottery ticket.
- Before spending anything, work out your breakeven ROAS and the most you can pay per 1,000 impressions.
- Turn every channel into the same unit, cost per 1,000 views, so you can compare them.
- A simple app can earn well. Copying the app is easy, copying its distribution is not.

## Builders avoid the one thing that scales

Developers will rewrite the backend three times before they spend $20 on an ad. I recognize this in myself.

The problem is that organic reach is unpredictable. One video gets 200,000 views and almost nobody searches for the app afterwards. Another gets 900 views. You can't plan a business on that.

Paid ads are different. They cost money, but the outcome is a number you can measure, tune and repeat. That makes marketing look a lot more like engineering.

A ratio worth remembering: on a small consumer app, expect to spend far more of your time on marketing than on code. Building the app is the easy part.

## Paid versus organic, in numbers

Compare two videos with the same view count.

```
Organic video
200,000 views × 0.5% search
= 1,000 visits

Ad
200,000 views × 5% CTR
= 10,000 visits
```

The ad gets 10x the traffic from the same attention, because the ad has a button and the organic post doesn't. (Both percentages are illustrative.)

Organic still matters. Ads also lift organic reach, because people see the ad, then search for you, then talk about you. Treat organic as a bonus on top of a paid engine, not as the engine.

## The three numbers to know before spending

You need these before your first ad:

1. **Gross margin.** What's left of each sale after per-sale costs: payment fees, AI or API calls, app store cut.
2. **Average order value (AOV).** What a buyer pays you on average in the first purchase.
3. **Target CAC.** The most you can pay to acquire one buyer and still make money.

### Breakeven ROAS

ROAS is revenue divided by ad spend. The breakeven point is:

```
breakeven ROAS =
  1 / gross margin
```

Examples:

- A physical product on a marketplace with a 20% margin needs a ROAS of 5x just to break even.
- A software product with a 90% margin breaks even at about 1.1x.

This is why software is such a good business to run ads for. A ROAS that would bankrupt an e-commerce seller is comfortable profit for an app.

### The most you can pay per 1,000 impressions

Ads are bought by CPM, the cost of 1,000 impressions. Work backwards from your funnel:

```
max CPM =
  1,000 × CTR × CVR × CAC
```

Worked example:

- Product price: $20, gross margin 90%.
- You're willing to spend the whole first purchase to get a buyer, so target CAC = $20.
- CTR (click-through rate) = 1.5%.
- CVR (visitor to buyer) = 4%.

```
max CPM =
  1,000 × 0.015 × 0.04 × $20
  = $12
```

If the platform charges you less than $12 per 1,000 impressions, the first purchase pays for the ad. Every upsell and renewal after that is profit.

Do this on paper before you launch. If the maximum CPM comes out at $0.50, your price is too low for paid ads, no matter how good the app is.

## Put every channel in the same unit

Influencers, UGC creators, billboards and ad platforms all quote prices differently. Convert each one to cost per 1,000 views.

```
Influencer post: $3,000
Views: 100,000
CPM = $3,000 / 100 = $30
```

If the same audience costs $3 CPM on an ad platform, the influencer is 10x more expensive. They'd need about a million views to match.

Some rules I want to keep:

- **Pay influencers on results.** Put a minimum-views clause and a views-based bonus in the contract.
- **UGC can beat ads even when it converts worse.** User-generated content from a pool of small creators can cost a fraction of an ad CPM. If it converts five times worse but costs ten times less, it still wins.
- **Look for underpriced attention.** A shop window, an airport, a niche ad network. Anything with a low CPM for your audience is worth testing.
- **Take platform credits.** Free ad credit run at 2x ROAS is free revenue.

## Copying an app is easy, copying distribution is not

Simple consumer apps can earn far more than their code suggests. That makes them tempting to clone.

Clones usually fail. The original's revenue comes from a marketing operation: hundreds of creatives, tested angles, a tuned funnel, sometimes a team of creators. The clone copies the screens and none of that.

The reverse is also true. Distribution can't rescue something nobody wants. If people don't want the product, a bigger ad budget just loses money faster.

## Try this

- Write down gross margin, AOV and target CAC for an app you'd like to build.
- Calculate breakeven ROAS and max CPM. If max CPM is tiny, raise the price before you write any code.
- List three channels your audience uses and estimate the CPM of each.
- Next post: [how to actually run the ads](/blog/running-paid-ads-like-an-engineer).
