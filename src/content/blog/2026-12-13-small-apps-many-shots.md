---
id: 11
title: "Small apps, many shots"
description: "Part 4 of my notes on building small B2C apps. Picking ideas, launching many of them, running operations with AI agents, and a four-week plan."
date: 2026-12-13
slug: "small-apps-many-shots"
banner: "./images/blog-11/small-apps-many-shots.jpg"
readCount: "7 min read"
tags: [ "business", "tech" ]
---

> **B2C app notes, part 4 of 4.** Previous: [Distribution is the product](/blog/distribution-is-the-product), [Running paid ads like an engineer](/blog/running-paid-ads-like-an-engineer), [Pricing, paywalls and cash flow](/blog/pricing-paywalls-and-cash-flow).

The first three parts covered selling. This one covers what to build, how to treat launches as a series of bets, and how AI agents can run much of the non-marketing work. It ends with the four-week plan I want to follow.

## TL;DR

- Simple consumer apps that make people feel good are the quickest path to revenue.
- Find ideas from demand signals, not from your own taste.
- Treat each app as one bet in a portfolio. Expect most to fail and a few to pay for everything.
- Let AI agents handle code, deploys and incident fixes, so your attention goes to marketing.
- Keep infrastructure cheap and boring so margin stays high.

## What to build

### Consumer apps that make people feel good

Business software has to solve a problem and convince a committee. A consumer app only has to make one person happy enough to pay.

Ideas that sound silly often sell best:

- self-image and style;
- relationships;
- manifestation and self-improvement;
- niche hobbies;
- pets.

Mass-market taste is similar across countries, so an idea that works in one market often works in others.

More notes:

- **Don't overestimate users.** Many people will pay for something they could do free with a tool they find too complicated.
- **Sell to older generations too.** Many are comfortable online, have money, and spend it.
- **One platform can be enough.** Plenty of iOS-only apps earn well.
- **B2C runs on merit, B2B on relationships.** In Southeast Asia, chasing small B2B SaaS deals is a hard road. Consumer apps reward whoever executes best.
- **Design matters.** Too many apps ship with generic AI-generated UI. Make yours look like someone cared.

### Where ideas come from

- **Search and app store keywords** with volume and weak results.
- **Trending niches** on short-video platforms.
- **Apps already making money.** A competitor proves demand. Estimate their revenue from downloads, a guess at conversion, and price, then ask whether you can out-market them.
- **Your own frustrations,** or those of people close to you. A directory or tool for a niche you know well is cheap to build and often ranks in search.
- **Tools you built for yourself.** If your team needed it, other teams might pay for it.
- **Friction in everyday life.** Remove a small annoyance and people pay.

Notice that clear thinking and taste are now the scarce inputs. Building got cheap, so weak ideas can no longer hide behind slow execution.

### Validate before building

You can sell before the product exists:

1. Run a small ad to a web page.
2. Offer discounted, refundable early access.
3. Collect feature requests from the people who pay.
4. Build exactly that, with AI doing most of the coding.

This only works for strong pain points. When it works, customers fund the build.

Speed matters here. With AI tools, going from idea to first paying customer in a day or two is realistic.

## Many shots instead of one big bet

Once you can run ads, write a paywall and ship quickly, the skill carries over to every new app. That changes the strategy:

- **Launch many small apps** and treat each one as an experiment.
- **Measure two hit rates.** Winning ads first, then winning products.
- **Cut losers fast** and double down on what sells.
- **Expect copycats.** Anything that works gets cloned. Your edge is the operation behind the app.

The company is really the machine that launches and sells apps, more than any single app.

Companies like Bending Spoons show the other end of this. They buy apps with proven demand, shrink the team, and run them efficiently.

## Let agents run the operation

The aim is that code, deploys and routine fixes need little of your attention. Here's what that can look like.

### One place for everything

Pipe all events into one chat app you check on your phone:

- deploy status;
- app store review status;
- error alerts;
- payments;
- ad performance;
- support messages.

You then manage the business from the same place you talk to your agents.

### Agents that fix production

1. An alert fires from your monitoring.
2. An agent reads it, finds the bug and opens a fix PR.
3. A second agent reviews the PR.
4. It ships.

You only step in when something is unclear.

### CLIs instead of dashboards

Ad managers and analytics dashboards are slow to use and invisible to agents. Write small command-line tools that wrap their APIs. Then an agent can:

- pull last week's ad results;
- pause the losers;
- run a cohort analysis;
- generate a batch of creatives through image and video model APIs.

### Agents managing agents

One orchestrating agent can drive several coding agents, for example by reading and typing into terminal panes in tmux. Have agents ask you questions asynchronously and give you clear options. Your job turns into making decisions quickly.

### Where it breaks

- **Coordination.** Many parallel agents produce merge conflicts and broken CI. Fix the pipeline before adding agents.
- **Rate limits.** Hosted git services rate-limit heavy agent traffic. A self-hosted forge like Forgejo avoids that.
- **Infrastructure access.** Agents with raw access to production are dangerous. Give them a constrained tool.
- **Too many tools.** Auto-generated API tools can overwhelm an agent. A tool that searches tools helps.
- **Memory.** Files work well for short-term memory. Use a real database for structured data.

### For mobile specifically

- **Demo videos in PRs.** Record a simulator or emulator session for every PR so reviewers can see the change.
- **Cheap iOS builds.** Rent a cloud Mac or rotate builds across team machines instead of paying per build.
- **Store apps are cheaper than they used to be.** Turning a web product into a store app is much less work with AI. Don't overpay for it.

## Keep infrastructure cheap

Infrastructure cost comes straight out of gross margin, so keep it small:

- **Dedicated servers** from providers like Hetzner or netcup cost a fraction of managed platforms.
- **Static content on a CDN** like Cloudflare, not on a platform that bills per request.
- **Self-hosted monitoring and analytics** with open-source tools such as SigNoz and OpenPanel.
- **Per-user data with Cloudflare Durable Objects.** One object per user or document is already a sharded database, with the object id as the shard key.
- **Rebuildable machines.** You should be able to rebuild any machine in minutes, because agents will eventually break one.

Keep backups and know how to restore them. Managed services make it easy to forget this until it matters.

## Indonesia as a test market

If you're in Indonesia, the local market is a cheap place to learn.

- **Cheap ads.** Ad costs are a fraction of US prices, so a small daily budget can show whether an ad works. The same test in the US needs a much bigger budget.
- **Iterate locally, then expand.** Once the numbers work locally, take the product to other markets.
- **Localize everything.** Language, examples, cultural details and creators. Localized content spreads more easily.
- **iPhone versus Android.** Globally, Android users are often cheaper to acquire per paying user. Locally, iPhone users tend to be the ones who buy from ads. Test both.
- **Cheap to start a company.** A PT Perorangan, a one-person limited company, costs very little to set up and lets you accept payments properly.
- **Avoid government contracts.** Procurement cases have gone badly for small vendors.

Earning in dollars from a global product is also a hedge against a weakening rupiah.

## My four-week plan

1. **Week 1.** Pick one small consumer idea from a demand signal. Write gross margin, AOV, target CAC, breakeven ROAS and max CPM on one page.
2. **Week 2.** Ship it as a web funnel with QRIS and a card option. Put login after the paywall. Use AI for most of the code.
3. **Week 3.** Make 20 cheap creatives across at least three personas. Run a separate test campaign with a small daily budget and a written kill rule.
4. **Week 4.** Raise the price once. Add a discount after a declined paywall. Track daily revenue minus ad spend and the days until cash arrives.

After that, launch the next app.

## The whole series

1. [Distribution is the product](/blog/distribution-is-the-product)
2. [Running paid ads like an engineer](/blog/running-paid-ads-like-an-engineer)
3. [Pricing, paywalls and cash flow](/blog/pricing-paywalls-and-cash-flow)
4. Small apps, many shots (this post)
