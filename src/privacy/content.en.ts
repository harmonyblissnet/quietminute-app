import type { PrivacyDoc } from "./types";

// Authoritative English version. Translations (nl/de/fr/es) mirror these blocks
// one-for-one. Brand names stay untranslated: The Quiet Minute, The Daily Practice,
// The Return, Mind Racing, The Release, Gumroad, Vercel, Substack.
export const en: PrivacyDoc = {
  title: "Privacy & your data",
  back: "← back",
  updated: "Last updated: 10 December 2026",
  blocks: [
    {
      p: "The Quiet Minute (thequietminute.app) is a small mindfulness practice by Naomi Etnel. This page explains, in plain language, what happens with your information. The short version: there is no account, we never ask for your name or email, and almost everything you do stays on your own device. The words you write in the exercises are never saved at all.",
    },

    { h: "Who is responsible" },
    {
      p: "**Naomi Etnel** is the data controller for The Quiet Minute (registered with the Dutch Chamber of Commerce, **KvK 42083997**). For any question, or to exercise your rights, email **[hello@naomietnel.com](mailto:hello@naomietnel.com)**.",
    },

    { h: "What you write in the exercises is never saved" },
    {
      p: "Some practices invite you to write — **Mind Racing** (writing out what feels too heavy), **The Release** (its deeper version), the gratitude and the intention at the end of the day, and anything you type inside a flow. That text lives only in your browser's memory, for that moment. It is **never** sent to us, never written to storage, never logged, and never shared. When you leave the screen or close the app, it is gone. There is no analytics or tracking on it. This is the heart of The Quiet Minute, and we will not break it.",
    },

    { h: "What is stored on your device" },
    {
      p: "So the daily features work, a little information is saved in your browser's local storage — **on your device only**. We cannot see it; it is never sent to us and never synced to an account. This includes:",
    },
    {
      p: "• your **daily check-ins** — the moods you pick, the feeling you name, your energy, any note, and your check-in history;\n• your **Daily Practice calendar** (\"the days you came back\") and small interface preferences;\n• your **language** choice and whether you have seen the one-time intros;\n• if you have unlocked the paid layer, your **unlock record** (see below).",
    },
    {
      p: "Because this lives only on your device, **we do not back it up or synchronise it.** If you clear your browser data, use private browsing, switch devices or browsers, or your browser evicts storage to free up space, this data can be lost — that is the trade-off of keeping it private to you.",
    },
    {
      p: "**Deleting it is in your hands.** The check-in screen has a *clear all data* button that erases every check-in on the device. You can also remove everything The Quiet Minute stores by clearing this site's data in your browser settings (and, if you installed the app, removing it). We keep no copy to delete on our side.",
    },

    { h: "Unlocking The Daily Practice (paid access)" },
    {
      p: "**No Quiet Minute account is needed** — ever. The Daily Practice is a one-time purchase.",
    },
    {
      p: "Payment is handled by **Gumroad**, acting as **Merchant of Record** (the official seller): Gumroad processes your payment and handles VAT. We never see your card details, and Gumroad is the party that collects and stores your payment information, under its own [privacy policy](https://gumroad.com/privacy).",
    },
    {
      p: "Which details reach us depends on the transaction. As the seller — through Gumroad's dashboard and its sales export — Gumroad may make some of the following available to us:",
    },
    {
      p: "• your **name and email address**, and other contact details;\n• **billing or address information**, where it is collected;\n• **purchase and order details** — products, dates, amounts, taxes and currency;\n• the **payment method and transaction references** — but never your full payment-card details;\n• your **licence keys**, activation counts and licence status;\n• **refunds, disputes and access status**;\n• **referral source, marketing attribution and email preferences**;\n• **product-access activity, email-open information, and any ratings or reviews**, where available.",
    },
    {
      p: "Not every item applies to every purchase. We use the purchase information Gumroad makes available only for **order administration, licence verification, customer support, refunds, and applicable accounting and legal obligations** — never for marketing without an appropriate legal basis. It is held by Gumroad and stays separate from everything The Quiet Minute keeps on your device: your practice writing and your check-ins are never part of your Gumroad purchase record.",
    },
    {
      p: "To open the paid layer you enter your **Gumroad licence key**. That key is **saved on your device** and is **sent to our verification endpoint and on to Gumroad** to confirm the purchase — both when you first activate and, now and then when you reopen **while online**, to re-check it. Only the key is sent; never anything you have written.",
    },
    {
      p: "• **Offline:** once verified, the paid layer keeps working offline on that device.\n• **Restoring access** on a new device or after clearing your data: enter the same licence key again (it is in your Gumroad confirmation email). A new activation or a restore needs an internet connection.\n• **Refunds & revoked access:** if a purchase is refunded or disputed, or a licence is revoked, the next online re-check ends access on the device. A temporary network or server problem never removes access.",
    },
    {
      p: "There is also an optional **member access code** doorway, intended for a future Substack membership. Today a code is simply checked against a value on our own server; **no data is sent to Substack**, and **automatic membership expiry is not implemented**. The full Substack membership integration is planned, not yet built.",
    },

    { h: "Installing the app & working offline" },
    {
      p: "The Quiet Minute is a Progressive Web App (PWA): you can add it to your home screen and use it offline. In plain terms:",
    },
    {
      p: "• A **service worker** is a small helper your browser runs for the site. It stores the app's files in **Cache Storage** so the app can open without a network.\n• The **app shell** — its code, styles, **fonts** and icons — is stored on your device, so the free practice works offline.\n• The four ambient **audio** tracks are **not** precached with the app: each is saved locally only once it has loaded online (the app also tries to fetch them in the background while you are online), so a track — including the paid breathing sounds — may not be available offline until it has been cached that way.\n• **Local storage** (described above) holds your check-ins, calendar, language and unlock.",
    },
    {
      p: "Preparing everything for offline, and activating a purchase, **need an internet connection** the first time. We **cannot guarantee permanent offline availability or permanent local storage** — browsers may clear caches or storage to free up space, after which the app simply re-prepares the next time you are online.",
    },

    { h: "Hosting & the services we use" },
    {
      p: "• **Vercel** hosts the site and runs our small verification function. Like any host, Vercel's servers process basic technical request data (such as your IP address and browser type) to deliver and secure the site — standard server logging, not tracking by us. Our Vercel team is on a paid (Pro) plan with **AI training disabled**, and Vercel's **Data Processing Addendum** applies under its standard Pro terms. Vercel's [privacy policy](https://vercel.com/legal/privacy-policy).\n• **Gumroad** processes purchases and licence checks, as described above ([privacy policy](https://gumroad.com/privacy)).\n• **Fonts are self-hosted.** The app serves the Cormorant Garamond and Jost typefaces from our own site and makes **no requests to Google Fonts** or any third party for fonts ([font licenses](/fonts/OFL.txt)).\n• **No analytics, advertising or tracking** services are used.",
    },
    {
      p: "**Not active:** the code contains a dormant sign-in component (Supabase) from an earlier design — it is switched off and **no data is sent to it**. The Substack membership integration above is planned, not yet active.",
    },

    { h: "Cookies & essential device storage" },
    {
      p: "The Quiet Minute uses **no advertising or cross-site tracking cookies**. The storage it does use — the service-worker cache and local storage — is there only to provide the app you asked for: offline use, remembering your unlock and language, and saving your check-ins when you choose to. It involves no tracking, stays on your device, and you can clear it anytime. Most of this is essential to features you have asked for; we do not claim that every item automatically qualifies for an exemption from consent requirements, and we keep storage to what the app needs.",
    },

    { h: "Why we process data, and the legal basis" },
    {
      p: "Because we keep almost nothing, there is little for us to process:",
    },
    {
      p: "• **Running and securing the site** (technical request data at Vercel) — our *legitimate interest* in delivering a working, secure service.\n• **Administering your purchase** (your licence key, sent to our endpoint and Gumroad, and the order information Gumroad makes available) — to *perform the contract* for the paid access you bought, including licence verification, support and refunds; our *legitimate interest* in preventing misuse; and, for tax and accounting records, a *legal obligation*.\n• **Payment** — handled by Gumroad as Merchant of Record under its own legal bases.\n• **Content and settings on your device** (check-ins, calendar, language) — stored *at your initiative* to provide the features you use; this stays on your device and is not processed by us.",
    },
    {
      p: "We do not use your data for advertising or profiling, and we do not sell it.",
    },

    { h: "How long data is kept" },
    {
      p: "• **On your device:** for as long as you keep it — until you clear it or your browser removes it. We set no retention because we hold no copy.\n• **Purchase records:** Gumroad keeps these under its own policy. Dutch business records such as invoices and accounts are generally subject to a **seven-year** statutory retention requirement (longer for certain records where applicable), so Naomi keeps the purchase information needed for tax and accounting for that period. This does not mean every personal-data field is held for seven years — anything not needed for that obligation is kept only as long as its purpose requires, and no longer.\n• **Server logs:** Vercel retains technical logs under its own policy.",
    },

    { h: "Where your data goes" },
    {
      p: "The only parties that receive personal data are our providers: **Vercel** (hosting) and **Gumroad** (payments and licence verification). We do not sell or share your data with anyone else.",
    },
    {
      p: "Vercel and Gumroad are based in the United States, so some processing may take place outside the European Economic Area. For **Vercel**, a Data Processing Addendum applies under our Pro plan and includes the EU **Standard Contractual Clauses** for applicable international transfers. For **Gumroad**, its [privacy policy](https://gumroad.com/privacy) states that it relies on the Standard Contractual Clauses for transfers of personal data from the EEA to the United States, and its [Data Processing Addendum](https://gumroad.com/dpa) incorporates the Standard Contractual Clauses for applicable transfers of seller data — with Gumroad acting as an independent controller for the payment and account data it collects as Merchant of Record, and as a processor for the seller data it handles on our behalf. This describes the safeguards that apply; it is not a claim that every international-transfer or GDPR requirement is automatically met.",
    },

    { h: "Your rights" },
    {
      p: "Under the GDPR you have the right to **access** your data, **rectify** it, **erase** it, **restrict** or **object** to its use, **data portability**, and to **withdraw consent**. Because almost everything is on your own device:",
    },
    {
      p: "• You can **see and delete** your check-ins and other local data directly in the app (*clear all data*) or through your browser's settings — no request needed.\n• For anything Naomi holds (your purchase information, via Gumroad), email **[hello@naomietnel.com](mailto:hello@naomietnel.com)** — for access, correction, deletion where possible, or a copy. Payment records that must be kept for legal reasons cannot always be erased on request, but their use is limited to that purpose.",
    },
    {
      p: "If you are in the EU/EEA and are not satisfied, you can complain to your data protection authority — in the Netherlands, the [Autoriteit Persoonsgegevens](https://autoriteitpersoonsgegevens.nl).",
    },

    { h: "Children" },
    { p: "The Quiet Minute is not directed at children under 16." },

    { h: "Changes" },
    {
      p: "If this statement changes, we will update the date at the top, and note anything significant clearly.",
    },

    { h: "Contact" },
    {
      p: "**Naomi Etnel** — data controller (KvK 42083997)\nthequietminute.app · **[hello@naomietnel.com](mailto:hello@naomietnel.com)**",
    },
  ],
};
