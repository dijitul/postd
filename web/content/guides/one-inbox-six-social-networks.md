---
title: "One inbox for Facebook, Instagram, TikTok, LinkedIn, X and Bluesky"
seoTitle: "One Social Inbox for Six Networks: What Works Where"
description: "How a small business can answer DMs and comments from Facebook, Instagram, TikTok, LinkedIn, X and Bluesky in one place, and what each network allows."
slug: one-inbox-six-social-networks
date: 2026-11-27
author: "Olly, dijitul"
pillar: inbox
type: cluster
product: office
primaryKeyword: "manage all social media messages in one place"
faq:
  - q: "Can one inbox show DMs from every social network?"
    a: "Not quite. Facebook, Instagram and Bluesky let an inbox read and send DMs. TikTok does not let apps access DMs for UK and EU business accounts, and Postd Office does not include X DMs or LinkedIn Page messages. Comments, replies and mentions work on all six."
  - q: "Does Postd Office work with personal LinkedIn profiles?"
    a: "No. It works with LinkedIn Company Pages only. You reply to comments on the Page's posts as the Page, and you can delete comments, but LinkedIn's API has no option to hide them."
  - q: "Why do LinkedIn commenters show as LinkedIn member?"
    a: "Because LinkedIn's API does not give apps the commenter's name. You still see the comment and can reply to it as your Page. You also need to reconnect LinkedIn every 60 days, which is LinkedIn's rule, not ours."
  - q: "How do I connect Bluesky to a social inbox?"
    a: "With your handle and an app password, created in Bluesky's settings. There is no approval process. If you want DMs in the inbox too, allow DM access when you create the app password."
  - q: "Is it worth connecting a network where I hardly get any messages?"
    a: "Usually yes, if you post there at all. A quiet network is exactly where a question sits unanswered for a week, because nobody thinks to check it. If you never post there, leave it out."
---

Postd Office now puts messages and comments from six networks in one inbox: Facebook, Instagram, TikTok, LinkedIn, X and Bluesky. Every comment, reply and mention lands in the same list, along with DMs from Facebook, Instagram and Bluesky, and each one comes with a reply drafted from answers you have approved. A few things are still out of reach, because the networks do not allow them: TikTok DMs for UK accounts, X DMs and LinkedIn Page messages. This guide sets out exactly what works on each network, and how to decide which ones to connect.

We make Postd Office, so read this as us describing our own product. I have tried to be as clear about the gaps as about what it does.

## What changed?

Postd Office started with three networks: Facebook, Instagram and TikTok. That covered most local businesses, because that is where most booking and price questions arrive. But it left out people who post elsewhere. A Chesterfield joinery firm gets trade enquiries as comments on its LinkedIn Company Page. A Nottingham bookshop has a loyal crowd on Bluesky. A Derby café gets tagged on X when the queue is out the door.

So LinkedIn, X and Bluesky are now in the same inbox, on the same plans, at the same price. Nothing about how it works has changed: drafts from your approved answers, translation both ways, abuse and spam flagged, unlimited team seats.

## What can you do on each network?

Here is the honest version. Each network decides what apps are allowed to read and do, so the list is not the same everywhere.

| Network | What arrives in the inbox | What you can do | What is not included |
|---|---|---|---|
| Facebook | Page Messenger messages, Page comments | Reply, hide, delete comments | Nothing for a business Page |
| Instagram | DMs and comments (business or creator account linked to a Facebook Page) | Reply, hide, delete | Personal Instagram accounts |
| TikTok | Comments | Reply, hide, delete | DMs: TikTok does not let apps access them for UK and EU business accounts |
| LinkedIn | Comments on your Company Page's posts | Reply as the Page, delete | Hiding (LinkedIn's API has none), Page messages, personal profiles |
| X | Replies and mentions | Reply, hide replies under your own posts | DMs |
| Bluesky | Replies, mentions and DMs | Reply, hide replies under your own posts | DMs, unless you allow DM access when you create the app password |

In short: **DMs** work on Facebook, Instagram and Bluesky. **Comments, replies and mentions** work on all six.

## How does each network connect?

You connect each account once, as the owner, and after that your team works from the inbox. Nobody needs your passwords.

1. **Facebook and Instagram** connect together through Meta. Your Instagram needs to be a business or creator account linked to your Facebook Page.
2. **TikTok** connects through TikTok's own login for your business account.
3. **LinkedIn** connects through LinkedIn's login, and you pick the Company Page. You need to be an admin of the Page.
4. **X** connects through X's login.
5. **Bluesky** connects with your handle and an app password, which you create in Bluesky's settings. There is no approval step. Switch on DM access when you create the password if you want Bluesky DMs in the inbox.

Each plan covers one brand, which means one account on each network. A salon with one Instagram, one Facebook Page and one TikTok is one brand. Two separate salons with their own accounts would need two plans.

## What should you know about LinkedIn?

Three things, all LinkedIn's rules rather than choices we made.

- **Company Pages only.** LinkedIn does not let apps like ours read comments on personal profiles. If your business lives on your own profile rather than a Page, this part will not help you.
- **Commenters show as "LinkedIn member".** LinkedIn's API gives the comment but not the name. You still reply to it, as the Page, and the person sees your reply on LinkedIn as normal.
- **Reconnect every 60 days.** LinkedIn's access tokens last 60 days, and longer-lived refresh tokens are only given to apps LinkedIn has specially approved ([LinkedIn's documentation on refresh tokens](https://learn.microsoft.com/en-us/linkedin/shared/authentication/programmatic-refresh-tokens)). So every two months the owner clicks reconnect. It takes a minute.

You also cannot hide a LinkedIn comment through the API, only delete it. For spam that is fine. For a grumpy but genuine complaint, reply rather than delete, because deleting is the kind of thing people screenshot.

## What about X and Bluesky?

They work in a similar way. Replies to your posts and mentions of your account arrive in the inbox, you reply from there, and you can hide replies that sit under your own posts. Hiding is useful for the crypto bots and the "DM me for followers" accounts that pile into replies on both networks.

X DMs are not included. On X, most customer questions to a local business come as public replies and mentions anyway, so this matters less than it sounds, but if your customers mostly DM you on X, you will still need the X app for those.

Bluesky is the one newer network where DMs do work. One tip: by default, Bluesky only lets people you follow send you a DM ([Bluesky's announcement of DMs](https://bsky.social/about/blog/05-22-2024-direct-messages)). A business account usually wants to change that in Bluesky's chat settings to allow messages from everyone, or customers will not be able to reach you.

## Why are TikTok DMs still missing?

Because TikTok does not let apps access DMs for business accounts registered in the UK and EU. TikTok's Business Messaging API is the only route, and inbox providers that use it, such as [Trengo](https://trengo.com/products/tiktok) and [respond.io](https://respond.io/integrations/tiktok-business-messaging), say it is not available to UK and European accounts. That applies to every tool, not just ours. TikTok comments are fully covered: reply, hide and delete.

For a UK business on TikTok, the practical answer is to point people at comments or your other channels in your bio, and check TikTok DMs in the app once a day.

## How much time does one inbox save?

It depends on how many places you check. Here is a worked example with every assumption stated, for a garden centre in Lincoln that posts on Facebook, Instagram, TikTok, LinkedIn (for trade and landscaping customers) and X.

**Assumptions:**

- 6 places to check: Facebook messages, Facebook comments, Instagram, TikTok, LinkedIn and X.
- Checked 4 times a working day, 6 days a week.
- About 3 minutes per place per check: open the app, switch to the business account, scroll notifications, reply or leave it.
- With one inbox: 4 checks a day at about 8 minutes each, because everything is in one list and most replies are already drafted.
- Owner's time valued at £35 an hour.

**The sums:**

- Separate apps: 6 places x 4 checks x 3 minutes = 72 minutes a day. Over 6 days, 432 minutes, or 7.2 hours a week.
- One inbox: 4 checks x 8 minutes = 32 minutes a day. Over 6 days, 192 minutes, or 3.2 hours a week.
- Saved: 4 hours a week x £35 = £140 a week, about £607 a month (£140 x 52 ÷ 12).

Sorting Office is £49 a month plus VAT, £58.80 with VAT. If your numbers look like that, it pays for itself several times over. If you get a few messages a week on one network, they will not, and the native app is fine.

The bigger saving is often not the time but the misses. A question on a LinkedIn post or a Bluesky reply is the one nobody checks, because it is not where the business usually hears from customers. We go into what slow replies cost in [how fast should a business reply to Facebook and Instagram messages](/guides/how-fast-reply-to-facebook-messages).

## Which networks should a small business connect?

Connect every network where you post, even the quiet ones. A quiet network is exactly where a question sits for a week. If you never post somewhere, leave it out.

| Business | Likely networks | Why |
|---|---|---|
| Hair salon in Nottingham | Instagram, Facebook, TikTok | Booking DMs and "how much?" comments |
| Plumber in Mansfield | Facebook, maybe X | Local Facebook groups and Page messages; the odd mention on X |
| Joinery or building firm in Chesterfield | Facebook, LinkedIn | Trade and commercial enquiries come through the Company Page |
| Café in Derby | Instagram, Facebook, TikTok, X | Opening hours questions, tags and mentions on busy days |
| Accountant in Leicester | LinkedIn, Facebook | Clients and referrers comment on LinkedIn posts |
| Independent shop with an online following | Instagram, Bluesky, X | Communities that moved to Bluesky still ask about stock and orders |

## What stays the same across all six networks?

Everything that makes the inbox worth having works the same on every network:

- **AI drafts every reply in your voice, only from answers you have approved.** If it does not know, it leaves the message for a person instead of guessing.
- **Every reply is a draft until approved.** Autopilot is off by default and is switched on one approved answer at a time, so you might let it answer "what time do you open?" on its own and nothing else.
- **Automatic translation both ways.** A comment in Polish appears in English; your reply goes back in Polish with an English copy for you.
- **Abuse, spam, scams and threats are flagged,** and urgent messages jump the queue and email the team.
- **Unlimited team seats,** with owner and agent roles and an activity log of who replied to what.

If you would rather understand how a social inbox works before choosing one, [one inbox for Facebook, Instagram and TikTok messages](/guides/social-media-inbox-small-business) covers the free and paid options, and [how to auto-reply to Instagram DMs without sounding like a robot](/guides/instagram-dm-auto-reply) covers the wording.

## Can Postd Office post to all six networks too?

Yes, on Head Office, at £99 a month plus VAT. The Publisher lets you write a post once and send a tailored version to each network, with its own caption, hashtags and @mentions, staggered so they do not all go out at the same moment, and scheduled up to 30 days ahead.

| Network | What the Publisher can post |
|---|---|
| Facebook | Text, photos, video |
| Instagram | Photos, video |
| TikTok | Photos, video |
| LinkedIn | Text, photos, video (Company Page) |
| X | Text, up to 4 photos, or a video |
| Bluesky | Text, up to 4 photos, or a video |

If you want the posts written for you rather than just sent out, that is our other product, postd, which writes posts from your website and Google reviews for Google Business Profile, Facebook, LinkedIn and X.

## What does it cost?

| Plan | Price | What you get |
|---|---|---|
| Sorting Office | £49 a month + VAT | The inbox for all six networks, unlimited seats |
| Head Office | £99 a month + VAT | The inbox, plus the Publisher for all six networks |

Annual billing gives two months free. Each plan covers one brand, one account on each network. There is no free trial, but there is a 30-day money-back guarantee you can claim yourself from the Billing page. Postd Office is a separate sign-up from postd.uk.

## Where to start

1. List every network you post on, and count the messages and comments on each over the last fortnight.
2. Look at the table above and note what each network allows. If most of your enquiries are TikTok DMs, an inbox will help less than you hope.
3. On Bluesky, check your chat settings let customers message you. On LinkedIn, make sure you are an admin of the Company Page.
4. If the count is more than a handful a week, or more than one person answers, try a single inbox for a month.

To see every comment, reply and DM from Facebook, Instagram, TikTok, LinkedIn, X and Bluesky in one place, [have a look at Postd Office](https://office.postd.uk/?utm_source=postd.uk&utm_medium=guide&utm_campaign=one-inbox-six-social-networks).
