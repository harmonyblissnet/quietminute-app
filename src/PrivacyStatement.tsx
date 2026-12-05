// The Quiet Minute — privacy statement. Reachable at /#privacy and from the
// footer. English first, Dutch below (the app itself is English).
//
// NOTE for Naomi — please confirm/adjust before relying on this:
//   • the controller name ("Naomi Etnel", KvK 42083997)
//   • the "last updated" date
// It's an honest, GDPR-minded draft, not formal legal advice — a quick glance
// from a lawyer is wise for full coverage.

const CONTACT = "hello@naomietnel.com";
const KVK = "42083997";
const UPDATED_EN = "Last updated: 27 November 2026";
const UPDATED_NL = "Laatst bijgewerkt: 27 november 2026";

export function PrivacyStatement({ onBack }: { onBack: () => void }) {
  return (
    <div className="legal">
      <button className="btn-back" onClick={onBack}>← back</button>

      <h1>Privacy &amp; your data</h1>
      <p className="legal-meta">{UPDATED_EN}</p>
      <p>
        The Quiet Minute (thequietminute.app) is a small mindfulness practice by
        Naomi Etnel. This page explains, in plain language, what happens with
        your data. The short version: the words you write in the exercises never
        leave your device.
      </p>

      <h2>What you write in the exercises is never saved</h2>
      <p>
        Anything you type inside a practice — what's on your mind, what you're
        letting go of, what you're grateful for — lives only in your browser, for
        that moment. It is never sent to us, never stored, never logged, and
        never shared. When you leave the screen, it's gone. There is no analytics
        or tracking on the content of your practice. This is the heart of The
        Quiet Minute, and we won't break it.
      </p>

      <h2>The only data we process</h2>
      <p>
        <strong>No account, no email.</strong> The free practice and the paid
        layer both work without signing up. We don't ask for your name or email
        to use The Quiet Minute.
      </p>
      <p>
        <strong>Unlocking The Daily Practice.</strong> You can buy it once through
        Gumroad, who act as Merchant of Record (the seller on record) and process
        your payment securely — we receive confirmation of your purchase, not your
        card details. To open it, you enter your Gumroad license key, or a member
        access code from our Substack. That key or code is checked on our own
        server when you activate, and re-checked now and then when you reopen while
        online (so a refund or an ended membership can end access). It's remembered
        only on your device; we don't store it for you. Nothing you write is ever
        sent during this check.
      </p>
      <p>
        <strong>Running the site.</strong> The site is hosted by Vercel. As with
        any website, their servers process basic technical information (such as
        your IP address and browser) to deliver and secure the site.
      </p>

      <h2>Cookies</h2>
      <p>
        We use no advertising or cross-site tracking cookies. A small amount of
        on-device storage remembers your unlock, your check-ins, and your chosen
        language — and never leaves your device.
      </p>

      <h2>Who processes data for us</h2>
      <p>
        Gumroad (payments) and Vercel (hosting). Each is bound to protect your
        data and has its own privacy policy.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see the data we hold about you, correct it, delete it, or
        stop its use, and withdraw consent at any time. Just email{" "}
        <a href={`mailto:${CONTACT}`}>{CONTACT}</a> and we'll take care of it. If
        you're in the EU/EEA and aren't satisfied, you may complain to your data
        protection authority (in the Netherlands, the Autoriteit
        Persoonsgegevens).
      </p>

      <h2>Keeping your data</h2>
      <p>
        We don't keep your practice content or your unlock key on our servers.
        Your check-ins and your unlock live on your device until you clear them.
        Gumroad keeps its own record of your purchase.
      </p>

      <h2>Children</h2>
      <p>The Quiet Minute isn't directed at children under 16.</p>

      <h2>Changes</h2>
      <p>If this statement changes, we'll update the date above.</p>

      <h2>Contact</h2>
      <p>
        Naomi Etnel (KvK {KVK}) — <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
      </p>

      <div className="legal-rule" />

      <div lang="nl">
        <h1>Privacy &amp; je gegevens</h1>
        <p className="legal-meta">{UPDATED_NL}</p>
        <p>
          The Quiet Minute (thequietminute.app) is een kleine mindfulness-praktijk
          van Naomi Etnel. Deze pagina legt in gewone taal uit wat er met je
          gegevens gebeurt. Kort gezegd: wat je in de oefeningen schrijft, verlaat
          je apparaat nooit.
        </p>

        <h2>Wat je in de oefeningen schrijft, wordt nooit opgeslagen</h2>
        <p>
          Alles wat je in een oefening typt — wat je bezighoudt, wat je loslaat,
          waar je dankbaar voor bent — bestaat alleen in je browser, voor dat
          moment. Het wordt nooit naar ons verstuurd, nooit opgeslagen, nooit
          gelogd en nooit gedeeld. Sluit je het scherm, dan is het weg. Er is geen
          analyse of tracking op de inhoud van je oefening. Dit is het hart van
          The Quiet Minute, en die belofte breken we niet.
        </p>

        <h2>De enige gegevens die we verwerken</h2>
        <p>
          <strong>Geen account, geen e-mail.</strong> Zowel de gratis oefening als
          de betaalde laag werken zonder je aan te melden. We vragen je naam of
          e-mail niet om The Quiet Minute te gebruiken.
        </p>
        <p>
          <strong>The Daily Practice ontgrendelen.</strong> Je kunt het eenmalig
          kopen via Gumroad, dat optreedt als Merchant of Record (de officiële
          verkoper) en je betaling veilig verwerkt — wij ontvangen een bevestiging
          van je aankoop, niet je kaartgegevens. Om het te openen voer je je
          Gumroad-licentiesleutel in, of een ledencode van onze Substack. Die
          sleutel of code wordt op onze eigen server gecontroleerd bij het
          activeren, en af en toe opnieuw als je online terugkomt (zodat een
          terugbetaling of beëindigd lidmaatschap de toegang kan stoppen). Hij
          wordt alleen op jouw apparaat onthouden; wij bewaren 'm niet. Wat je
          schrijft wordt bij deze controle nooit meegestuurd.
        </p>
        <p>
          <strong>De site draaiende houden.</strong> De site wordt gehost door
          Vercel. Zoals bij elke website verwerken hun servers basale technische
          gegevens (zoals je IP-adres en browser) om de site te tonen en te
          beveiligen.
        </p>

        <h2>Cookies</h2>
        <p>
          We gebruiken geen advertentie- of trackingcookies. Een klein beetje
          opslag op je apparaat onthoudt je ontgrendeling, je check-ins en je
          gekozen taal — en verlaat je apparaat nooit.
        </p>

        <h2>Wie gegevens voor ons verwerkt</h2>
        <p>
          Gumroad (betalingen) en Vercel (hosting). Elk is verplicht je gegevens
          te beschermen en heeft een eigen privacybeleid.
        </p>

        <h2>Je rechten</h2>
        <p>
          Je kunt vragen welke gegevens we van je hebben, ze laten corrigeren of
          verwijderen, het gebruik laten stoppen, en je toestemming altijd
          intrekken. Mail hiervoor{" "}
          <a href={`mailto:${CONTACT}`}>{CONTACT}</a> en we regelen het. Ben je
          niet tevreden, dan kun je een klacht indienen bij de Autoriteit
          Persoonsgegevens.
        </p>

        <h2>Hoelang we gegevens bewaren</h2>
        <p>
          We bewaren je oefeningteksten of je ontgrendelsleutel niet op onze
          servers. Je check-ins en je ontgrendeling blijven op je apparaat tot je
          ze wist. Gumroad bewaart zijn eigen administratie van je aankoop.
        </p>

        <h2>Kinderen</h2>
        <p>The Quiet Minute is niet gericht op kinderen onder de 16.</p>

        <h2>Wijzigingen</h2>
        <p>Verandert deze verklaring, dan passen we de datum hierboven aan.</p>

        <h2>Contact</h2>
        <p>
          Naomi Etnel (KvK {KVK}) — <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
        </p>
      </div>

      <button className="btn-back" onClick={onBack} style={{ marginTop: 32 }}>← back</button>
    </div>
  );
}
