import Link from "next/link";
import styles from "./privacy.module.css";

export const metadata = {
  title: "Privacy Policy | Prime Taxis",
  description: "How Prime Taxis handles booking details, website data and privacy requests.",
  alternates: { canonical: "https://primetaxis.co.nz/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className={styles.page}>
      <article>
        <h1>Privacy policy</h1>
        <p className={styles.updated}>Last updated: 6 December 2026</p>
        <p>
          Prime Taxis (Waiheke Prime Taxis) provides taxi and tour services on
          Waiheke Island, New Zealand. This notice explains how personal
          information is handled when you use our website or contact us about a booking.
        </p>

        <h2>Information we collect</h2>
        <p>
          Our booking form collects your first name, email address, phone number,
          pickup and drop-off addresses, travel date and time, passenger count,
          and chosen service (taxi, hourly, tour or group).
          You can also provide an optional message. Please only include information
          needed to arrange your trip, and avoid sending sensitive details.
        </p>
        <p>
          Required fields help us respond to your request and arrange your ride.
          Without those details, we may be unable to process your booking. You can
          also call <a href="tel:+642102613991">0210 261 3991</a> to discuss your trip.
          The website booking form does not request payment card details.
        </p>

        <h2>How booking information is used and shared</h2>
        <p>
          We use the details you provide to respond to enquiries, confirm and
          coordinate bookings, contact you about your journey, and handle related
          customer service requests. Relevant trip details may be shared with the
          driver arranging or providing your ride.
        </p>
        <p>
          Website booking requests are sent to our business email inbox using
          Mailgun, an email delivery service. Email and website hosting providers
          process information to deliver these services. These providers may
          process or store information outside New Zealand. Information may also
          be disclosed where required by law.
        </p>

        <h2>Website data, cookies and Google services</h2>
        <p>
          Our website loads Google Tag Manager, which manages website tags.
          Depending on the tags configured, Google or other providers may receive
          technical and usage data, such as your IP address, browser and device
          information, pages visited and interactions, and may use cookies or
          similar technologies for analytics or advertising measurement.
        </p>
        <p>
          You can manage or block cookies in your browser settings. For more about
          Google&apos;s handling of information, see the{" "}
          <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.
          External sites linked from this website have their own privacy policies.
        </p>

        <h2>Storage and retention</h2>
        <p>
          Booking information is held in our business email records and the
          systems used to handle your request. Retention depends on the purpose
          of the record, including booking administration, resolving enquiries and
          applicable recordkeeping obligations. Contact us to ask about the
          information held about you, how it is protected, or whether it can be deleted.
        </p>

        <h2>Access, corrections and privacy concerns</h2>
        <p>
          Under New Zealand&apos;s Privacy Act 2020, you can ask to access personal
          information we hold about you and request corrections. If a correction
          is not made, you can ask for a statement of your requested correction
          to be attached to the information.
        </p>
        <p>
          For a privacy request or concern, email{" "}
          <a href="mailto:waihekeprimetaxis@gmail.com">waihekeprimetaxis@gmail.com</a>{" "}
          or call <a href="tel:+642102613991">0210 261 3991</a> and ask for the
          person responsible for privacy. We may need to verify your identity
          before releasing or changing personal information.
        </p>
        <p>
          You can also contact the{" "}
          <a href="https://www.privacy.org.nz/your-rights/your-privacy-rights/">
            Office of the Privacy Commissioner
          </a>{" "}
          for information about your rights or to raise a privacy concern.
        </p>
        <p><Link href="/">Back to Prime Taxis</Link></p>
      </article>
    </main>
  );
}
