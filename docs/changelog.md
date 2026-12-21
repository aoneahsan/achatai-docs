---
sidebar_position: 95
title: "AChat changelog: what changed and when"
sidebar_label: "Changelog"
description: AChat release history — the rebuild that adds personal chats, groups, communities and status, and the earlier releases of the anonymous chat.
keywords: [AChat changelog, release notes, version history]
last_update:
  date: 2026-12-04
  author: AChat team
---

# Changelog

The in-app [release notes](https://achat.aoneahsan.com/feed) are the authority, with the date each change shipped. Older entries here describe AChat as it was at the time.

## Recovery help (2026-12-04)

- **Your history can come back without your recovery key:** if you lose every linked device and your recovery key, AChat can help restore your chat history after you sign in, pass two-step verification and wait seven days. See [Devices & recovery key](./features/devices-and-recovery.md#recovery-help).
- **On unless you turn it off:** while it's on, AChat's recovery service keeps a separately sealed copy of the key to your encrypted history. Turn it off in Account › Security for strict end-to-end protection, and the copy is removed.
- **Accounts from before recovery help** see one quiet notice on Chats, and no copy is made until it has been shown.

## Eleven languages (2026-11-27)

- **Six more languages:** Chinese, Hindi, Portuguese (Brazil), Russian, Japanese and Urdu join English, Spanish, French, German and Arabic, in the app, its public pages, its emails and these docs. Urdu reads right to left in Nastaliq.
- **Every public page has its own address in each language**, such as `/ja/about`, and a choice of language carries over to the next visit.
- **Translate** in Draft help offers all eleven.

## Other apps, assistants and two-step sign-in (2026-11-21)

- **Reach your own account from outside AChat:** an API with access keys, a connection for Claude, ChatGPT, Claude Code and Cursor, and signed webhooks, all under Account › Other apps. Your profile, settings, status posts and blocked list can be changed; contacts, chats and communities are read only. See [AChat for developers](./developers/index.md).
- **End-to-end encrypted chats stay out:** outside apps see a chat's name and members, never its messages. An assistant's delete waits for your yes on AChat.
- **Two-step sign-in:** a code from an authenticator app after Google, ten recovery codes, and an optional 7-day remembered browser. See [Two-step sign-in](./developers/two-step-sign-in.md).

## White-label payments and the buyout royalty (2026-11-14)

- **Licences, buyouts and renewals are paid by Wise bank transfer.** The AChat team confirms the transfer, then the licence key comes by email.
- **A buyout now carries a royalty:** 7% of the gross revenue AChat earns, paid quarterly with a revenue statement, for as long as it earns. See [White-label questions](./white-label/faq.md).

## White-label licences and source buyouts (2026-11-13)

- **Run AChat under your own name:** the AChat team hosts it at your domain with your name, logo and colours, on the web and Android, with iOS on request. See [White-label & licensing](./white-label/index.md).
- **Or buy it outright:** the source code of every repository that builds the web and Android app, after which AChat comes off sale.
- **Check any copy's licence** by key or by domain on [Verify a licence](https://achat.aoneahsan.com/verify-license).

## Archive messages and replies (2026-10-30)

- **Archive a message or a reply** from its menu. Your own is hidden for everyone until you unarchive it; someone else's is hidden for you only. A main message takes its thread with it, except that other people's replies to your own message stay, under "Message archived".
- **Select** several messages, replies or chats, then archive or unarchive them together. The bar says who stops seeing them before you press "Archive".
- **Archived chats**, **Archived messages** and **Archived replies** each have their own view. Archiving sets no expiry of its own, and only you can unarchive what you archived. See [Manage messages](./features/manage-messages.md#archive-and-private-archive).

## Rebuild (2026-10-03)

AChat was rebuilt from scratch. It went live at achat.aoneahsan.com on 2026-10-03.

- **Personal chats and contacts:** add people by username, invite link or QR code, with message requests, blocks, online status and read receipts. Personal chats and private groups are end-to-end encrypted.
- **Linked devices and a recovery key** bring your history to each device you approve, and back if you lose them all. Approving a link carries the history across.
- **Groups** with roles and invite links, readable (read-only) after you leave; **communities** with channels, threads, Mature marking, reports, bans and a moderation history.
- **Status** for your contacts, gone after 24 hours.
- **Anonymous rooms** keep working, old links included, with passwords, kept rooms and a private archive. Earlier messages and files in password rooms stay readable.
- **Messages:** edit, forward, pins, polls you can close, disappearing messages per chat, view once, Clear for me / Clear for everyone, and a per-chat Trash.
- **Writing:** drafts, spoilers, maths, mentions, stickers, pasted images, voice notes, dictation, on-device translation and read aloud.
- **Privacy on this device:** privacy screen, neutral tab title, clipboard clearing and Wipe from this device.
- **Device and location history**, opt-in per chat, with consent before entry.
- **Plans:** Free, Pro and Team / Family, paid in AChat's own checkout, plus referrals.
- **Paying by card**, when card payment is available: a monthly or yearly subscription taken on Polar's page, managed under Your subscription in Account. Bank transfer stays.
- **Five languages:** English, Spanish, French, German and Arabic.
- **Admin panel** that shows chat details but never messages, with an action log nobody can edit, Keep forever grants and admin-set search limits.
- **Offline:** an outbox that sends in order when you're back.
- **Search** on your device, over a set number of chats and messages.

Not included: voice and video calls.

## Thread deletion fix (2026-08-05)

- Delete one thread reply on its own, or delete the message a thread starts from to move it and every reply to Trash together.

## 0.4.0: first Google Play release (2026-07-24)

- The no-signup anonymous chat as an Android app.
- Long chats load their newest messages first, with **Load earlier**.
- Analytics and error reports that never receive chat IDs, messages, passwords or files.
- Optional account emails, a contact page and opt-in push notifications.

## 0.3.0: manage, search and lock (2026-06)

- On-device search across the chats you'd opened.
- A per-chat Trash, a private archive for signed-in people, and forwarding.
- Adding a password to an open chat later; earlier messages stayed as sent.
- An administrator role with an action log.

## 0.2.0: Play Store preparation (2026-06)

- Account deletion in the app, and privacy, terms and store declarations.

## Earlier (2026-05)

- **Spaces:** threads, private group chats, public communities and the embeddable widget.
- **Keeping chats:** optional Google sign-in to keep a chat past its 10 days.
- **Composer and themes:** reactions, polls, pins, a command palette, message editing, mentions, export and the theme customiser.
- **First release:** anonymous chats by ID, optional password encryption, file uploads and 10-day auto-delete.
