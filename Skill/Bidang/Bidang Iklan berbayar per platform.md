---
tipe: bidang
tags: [skill, bidang]
---
# Bidang Iklan berbayar per platform

Untuk iklan TikTok, Meta, Google, dan platform lain. Kembali ke [[Skill Induk]].

- **ads-amazon**: Audit Amazon Ads Sponsored Products, Sponsored Brands, Sponsored Display, DSP, ACOS, TACOS, ASIN targeting, retail readiness, and search terms. Read-only.
- **ads-apple**: Audit Apple Ads Search Match, App Store placements, custom product pages, AdServices and AdAttributionKit attribution, keywords, and MMP reconciliation. Read-only.
- **ads-attribution**: Audit cross-platform attribution, conversion definitions, reporting windows, GA4, AdServices, MMPs, and discrepancies. Refuses incompatible conversion totals.
- **ads-audit**: Run a complete multi-platform paid advertising account audit with deterministic diagnostics, platform workers, partial-audit weighting, and unscored beta checks....
- **ads-budget**: Plan and review paid-media budget allocation, bidding strategy, pacing, marginal return, and ROAS targets across platforms. Use ads-math for calculations.
- **ads-claude-ads**: Source-grounded paid advertising across Google, Meta, YouTube, LinkedIn, TikTok, Microsoft, Apple, Amazon, Reddit, Pinterest, Snapchat, and X: audits, strategy, budget,...
- **ads-competitor**: Research competitor paid ads, messaging, formats, landing pages, Google Ads Transparency, and Meta Ad Library from transparent public sources. Read-only.
- **ads-create**: Write paid-ad concepts, copy, and creative briefs from a brand profile; text only, no image files or video. Triggers on: campaign brief, campaign concepts, ad copy, ad...
- **ads-creative**: Audit paid-ad copy, images, video hooks, creative diversity, format coverage, message match, and creative fatigue across platforms. Read-only review.
- **ads-dna**: Extract a public-safe brand and offer profile from an authorized website. Triggers on: brand DNA, brand profile, brand identity, brand style, brand colors, brand voice,...
- **ads-generate**: Render paid-ad image files from an approved creative brief via a configured provider; writes no copy or concepts. Triggers on: generate ad images, create ad creatives,...
- **ads-google**: Audit Google Ads Search, Shopping, Performance Max, PMax, Demand Gen, GAQL export, search terms, negative keywords, and conversion tracking. Read-only.
- **ads-landing**: Audit paid-ad landing pages for message match, mobile UX, forms, tracking, and conversion friction via guarded fetch. Blocks redirects to private or metadata IPs.
- **ads-launch**: Draft a campaign launch and prepare an approved apply plan through capability-gated adapters with rollback and guardrails. Defaults to --draft.
- **ads-linkedin**: Audit LinkedIn Ads Insight Tag, Lead Gen Forms, ABM campaigns, Thought Leader Ads, professional audiences, bidding, and B2B policy. Read-only.
- **ads-math**: Calculate paid-media CPA, CPL, CPC, CPM, ROAS, MER, break-even targets, contribution margin, LTV:CAC, and budget forecast models via claude-ads-core.
- **ads-meta**: Audit Meta Ads (Facebook and Instagram), Pixel, Events Manager, Advantage+, creative diversity, audiences, placements, and cold-start accounts. Read-only.
- **ads-microsoft**: Audit Microsoft Advertising (Bing Ads) UET, search and audience campaigns, Google Ads imports, syndication, Copilot inventory, and immutable settings. Read-only.
- **ads-monitor**: Monitor weekly pacing, delivery, post-launch performance, creative fatigue, tracking health, policy status, and anomalies across paid-ad snapshots. Read-only.
- **ads-optimize**: Optimize campaign bids and budget with a reversible draft change, counter-hypothesis, and rollback. Campaign optimization defaults to --draft; refuses deletion.
- **ads-photoshoot**: Generate rights-cleared product photography variants from an authorized product image. Triggers on: product photo, product photography, photoshoot, enhance product...
- **ads-pinterest**: Audit Pinterest Ads promoted Pins, catalog sales, shopping ads, Pinterest Tag, Performance+, and visual creative. Read-only platform audit.
- **ads-plan**: Build paid-advertising strategy, media plan, channel architecture, budget cadence, and a prioritized test roadmap. Plans what to test; ads-test owns single-test design,...
- **ads-reddit**: Audit Reddit Ads community targeting, conversation ads, Reddit Pixel, dynamic product ads, catalog readiness, and brand safety. Read-only.
- **ads-report**: Render a client Markdown, HTML, or PDF report from a validated Claude Ads JSON audit bundle with calibrated Observed, Diagnosed, Assumed, and Unverified labels.
- **ads-research**: Refresh stale paid-ads API, policy, benchmark, and GitHub research sources, handling expired refresh_due dates and reverify-or-demote checks cleanly.
- **ads-server-side-tracking**: Audit server-side tracking, sGTM, Meta CAPI, TikTok Events API, browser/server deduplication, event_id, consent, and hashing. Read-only.
- **ads-setup**: Onboard a new paid-media client and set up KPI, data-source, privacy, credential-reference, and account guardrails. Handles safe installation and refuses secret storage.
- **ads-snapchat**: Audit Snapchat Ads Snap Pixel, AR Lens ads, app-install campaigns, catalog formats, mobile creative, and brand safety. Read-only.
- **ads-test**: Design one paid-ad A/B test or experiment and read it out: preregistered hypothesis, power, sample size, duration, randomization, and stopping rules without peeking.
- **ads-tiktok**: Audit TikTok Ads Pixel, Smart+, TikTok Shop, GMV Max, Spark Ads, mobile creative, and attribution. Read-only; use ads-server-side-tracking for server events.
- **ads-validate**: Validate the Claude Ads run bundle, schemas, maturity, capabilities, ownership-manifest uninstall, and release readiness via ads validate, ads status, and ads next.
- **ads-x**: Audit X Ads (Twitter Ads) promoted posts, conversation targeting, X Pixel, keyword targeting, brand safety, and reporting. Read-only.
- **ads-youtube**: Audit YouTube Ads Shorts, skippable in-stream, pre-roll, bumper, CTV campaigns, video creative, brand safety, and measurement. Read-only; use ads-google for Search.
