---
id: 10
title: "Pricing, paywalls and cash flow"
description: "Part 3 of my notes on building small B2C apps. Charge more, design the paywall around the traffic source, and get paid before the ad bill arrives."
date: 2026-12-12
slug: "pricing-paywalls-and-cash-flow"
banner: "./images/blog-10/pricing-paywalls-and-cash-flow.jpg"
readCount: "5 min read"
tags: [ "business", "marketing" ]
---

> **B2C app notes, part 3 of 4.** Previous: [Distribution is the product](/blog/distribution-is-the-product), [Running paid ads like an engineer](/blog/running-paid-ads-like-an-engineer). Next: [Small apps, many shots](/blog/small-apps-many-shots).

Ads only work if the money side works. This part covers what you charge, how the paywall works, and when the cash arrives. The last one surprised me most.

## TL;DR

- Most builders underprice. When ads stop being profitable, try raising the price first.
- Charging money filters for customers who stick around.
- Use a hard paywall for paid traffic and something softer for organic users.
- How fast cash comes back limits how fast you can grow. Web payments that settle in days beat app store payouts that take weeks.
- Push gross margin as close to 100% as you can.

## Raise prices first

When an ad campaign stops being profitable, the instinct is to cut spend or rework the creative. Try raising the price first.

Then work the other levers in order:

1. **Price.** Up.
2. **CTR and CPM.** Better creatives raise click-through and lower cost.
3. **Conversion.** A better funnel and paywall.
4. **Order value.** Plan mix, upsells, downsells and order bumps.

Some habits:

- **Overcharge at launch, then come down.** Lower the price until price × conversion stops going up.
- **Re-price after you build.** Prices set before building are almost always too low.
- **Higher prices filter.** Cheap plans attract the most price-sensitive buyers, who churn first and complain most. Rob Walling has talked about this often.
- **Charging filters for commitment.** Free offers attract everyone, including people who'll never use the product.

## Paywall tactics

- **Hard paywall for paid traffic.** You paid to acquire these users, so ask for money right away. Organic users can get a freemium path.
- **Price the two sources separately.** A stronger post-click funnel lets you bid higher in the ad auction than competitors can.
- **Discount after a decline.** When someone closes the paywall, show a one-time discount. This step alone can raise average revenue per user noticeably.
- **One clear button.** Adding a second pay option can cut conversion.
- **Login goes last.** Put sign-in after onboarding and after the paywall. Asking first loses a large share of the funnel.
- **Weekly plans for utility apps.** Weekly billing is normal in some utility categories.

### The free-score funnel

A pattern I like:

1. The user takes a short quiz or uploads something.
2. They get a free result plus a hint of what they could reach.
3. The gap between the two makes them curious.
4. A paid, detailed report closes the gap.

It works well for self-improvement products, because the free part delivers real value and the paid part is the obvious next step.

### Upsells after the purchase

Apps rarely use the post-purchase offers that e-commerce brands rely on:

- an add-on product right after checkout;
- a free upgrade from monthly to quarterly, so you collect more cash upfront;
- web-only upsells, which avoid the app store cut on a customer you already paid for.

## Cash flow decides how fast you grow

This was the most useful idea I found.

Once ads are profitable, you'd want to spend as much as possible. What limits you is cash. You pay for ads now and the revenue arrives later.

```
Ad bill due:
  ~30 days
Web payments (card, QRIS):
  a few days
App store payout:
  ~45 days after the store's
  fiscal month ends,
  so 1 to 2 months
```

If the app store pays you after the ad bill is due, every extra dollar of ads ties up your own cash for weeks. The faster you grow, the more cash you need.

If web payments settle before the ad bill is due, the cycle turns negative. Customers' money funds the next round of ads, and growth pays for itself without investors.

That's why many app businesses send ad traffic to a web checkout first and then into the app. People call it a web-to-app funnel.

Other notes:

- **Trials delay cash.** A free trial adds days before anyone pays. It has to raise conversion enough to cover that.
- **Early payouts cost a fee.** Some subscription platforms advance your app store money early for a percentage. At scale that can be worth it.
- **Margin compounds daily.** If you can re-spend profit every few days, a healthy margin grows quickly.

### For Indonesia

- **QRIS.** It's cheap (around 0.7% for most merchants), needs no card, and settles quickly with most gateways.
- **Prepaid packages.** Credit cards are uncommon, so subscriptions are awkward. Sell 3, 6 and 12-month packages instead. You get cash on day one and the buyer doesn't worry about forgotten renewals.
- **Incomplete payments.** Some buyers pick a payment method and walk to a convenience store to pay, and many never complete. Expect a gap between checkout and payment, and follow up.
- **Switch gateways if fees rise.** Payment gateways are a commodity. Move when fees change.

## Push gross margin toward 100%

Higher margin means a lower breakeven ROAS, which means more ads are profitable. Ways to raise it:

- **Use the cheapest model that works.** Many features don't need a frontier model. A classifier plus a lookup table can replace a per-user AI call entirely.
- **Have big models build systems, not run them.** Use the expensive model once to build the logic. Cheap code runs it for every user.
- **Let users bring their own AI.** Some products let users connect their own AI subscription, so inference costs nothing to you.
- **Go direct to API providers.** Reseller platforms add a markup.
- **Self-host the boring parts.** Analytics, monitoring and git hosting are cheap on your own server.

## Metrics I want to watch

- **Revenue minus ad spend**, daily.
- **Free cash flow.** Most other metrics stand in for it.
- **Retention.** Ask about it before believing anyone's MRR screenshot.
- **Days until cash arrives**, per payment method.

## Try this

- Raise the price on something you sell, or plan to sell, and watch conversion for a week.
- Add a one-time discount screen after a paywall is dismissed.
- Map the cash timeline for your app: when you pay for ads, and when each payment method pays you.
- Find one per-user AI call that cheaper logic could replace.
- Next post: [small apps, many shots](/blog/small-apps-many-shots).
