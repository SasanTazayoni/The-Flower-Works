import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import PageHeader from '@/components/PageHeader';
import ContactDetails from '@/components/ContactDetails';
import ExternalLink from '@/components/ExternalLink';

export const metadata: Metadata = pageMetadata({
  path: '/privacy-policy',
  title: 'Privacy Policy | The Flower Works West London Florist',
  description:
    'The privacy policy of The Flower Works explains how we collect, use and protect your personal data when you use our website or order flowers.',
});

export default function PrivacyPolicy() {
  return (
    <main id="main-content">
      <section className="block--grey">
        <div className="container legal-content">
          <PageHeader>Privacy Policy</PageHeader>
          <p>Last updated: 4 December 2026</p>
          <p>This privacy notice tells you what to expect us to do with your personal information.</p>
          <div className="legal-content__section">
            <h2>Contact details</h2>
            <ContactDetails />
          </div>
          <div className="legal-content__section">
            <h2>What information we collect, use, and why</h2>
            <p>
              We collect or use the following information to provide services and goods, including
              delivery:
            </p>
            <ul>
              <li>Names and contact details</li>
              <li>Addresses</li>
            </ul>
            <p>
              When you visit this website, our hosting provider automatically processes technical
              information such as your IP address and browser type so it can deliver the site and
              keep it secure.
            </p>
          </div>
          <div className="legal-content__section">
            <h2>Lawful bases and data protection rights</h2>
            <p>
              Under UK data protection law, we must have a &quot;lawful basis&quot; for collecting
              and using your personal information. You can find out more about lawful bases on the{' '}
              <ExternalLink href="https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/">
                ICO&apos;s website
              </ExternalLink>
              .
            </p>
            <p>Your data protection rights include:</p>
            <ul>
              <li>
                <span className="bold">Your right of access</span> – You have the right to ask us
                for copies of your personal information.
              </li>
              <li>
                <span className="bold">Your right to rectification</span> – You have the right to
                ask us to correct or delete personal information you think is inaccurate or
                incomplete.
              </li>
              <li>
                <span className="bold">Your right to erasure</span> – You have the right to ask us
                to delete your personal information.
              </li>
              <li>
                <span className="bold">Your right to restriction of processing</span> – You have
                the right to ask us to limit how we can use your personal information.
              </li>
              <li>
                <span className="bold">Your right to object to processing</span> – You have the
                right to object to the processing of your personal data.
              </li>
              <li>
                <span className="bold">Your right to data portability</span> – You have the right
                to ask that we transfer the personal information you gave us to another
                organisation, or to you.
              </li>
              <li>
                <span className="bold">Your right to withdraw consent</span> – When we use consent
                as our lawful basis you have the right to withdraw your consent at any time.
              </li>
            </ul>
            <p>
              If you make a request, we must respond to you without undue delay and in any event
              within one month. To make a data protection rights request, please contact us using
              the details at the top of this page.
            </p>
            <p>
              <span className="bold">
                Our lawful bases for collecting or using personal information to provide services
                and goods are:
              </span>
            </p>
            <ul>
              <li>
                <span className="bold">Consent</span> – we have permission from you after we gave
                you all the relevant information. You have the right to withdraw your consent at
                any time.
              </li>
              <li>
                <span className="bold">Legitimate interests</span> – we collect or use your
                information because it benefits you or our organisation without causing an undue
                risk of harm to anyone. Our legitimate interests are: responding to customer
                enquiries and providing floristry services.
              </li>
            </ul>
          </div>
          <div className="legal-content__section">
            <h2>Where we get personal information from</h2>
            <p>
              Directly from you — when you submit our online enquiries form or contact us directly.
            </p>
          </div>
          <div className="legal-content__section">
            <h2>How long we keep information</h2>
            <p>
              We retain customer enquiry and order details for up to 1 year, after which they are
              securely deleted.
            </p>
          </div>
          <div className="legal-content__section">
            <h2>Who we share information with</h2>
            <p>
              <span className="bold">Data processors</span>
            </p>
            <p>
              <span className="bold">Formspree</span> – They receive and store customer enquiry
              submissions made through our website contact form.
            </p>
            <p>
              <span className="bold">Hostinger</span> – They host this website and process
              technical information, such as your IP address, when you visit it.
            </p>
            <p>
              Formspree is based in the United States, so enquiry form submissions may be
              transferred outside the UK. These transfers are protected by the safeguards UK data
              protection law requires, such as the UK–US data bridge or contractual clauses approved
              by the ICO.
            </p>
          </div>
          <div className="legal-content__section">
            <h2>Cookies</h2>
            <p>
              Cookies are small text files placed on your device by websites you visit. This
              website does not use any first-party cookies — we do not set cookies ourselves.
            </p>
            <p>
              Our fonts, icons and animations are served from this website itself, so loading them
              does not contact any third party.
            </p>
            <p>One page uses a third-party service that may place cookies or make network requests:</p>
            <ul>
              <li>
                <span className="bold">Google Maps</span> – The map on our Contact page is embedded
                from Google Maps. When that page loads, your browser connects to Google&apos;s
                servers, and Google may set cookies and log your IP address and browser information.
                For more information, see{' '}
                <ExternalLink href="https://policies.google.com/privacy">
                  Google&apos;s Privacy Policy
                </ExternalLink>
                .
              </li>
            </ul>
            <p>
              You can control or disable cookies through your browser settings. Disabling
              third-party cookies will not affect your ability to use this website.
            </p>
          </div>
          <div className="legal-content__section">
            <h2>How to complain</h2>
            <p>
              If you have any concerns about our use of your personal data, you can make a
              complaint to us using the contact details at the top of this page.
            </p>
            <p>
              If you remain unhappy with how we&apos;ve used your data after raising a complaint
              with us, you can also complain to the ICO:
            </p>
            <address>
              <p>
                Information Commissioner&apos;s Office
                <br />
                Wycliffe House
                <br />
                Water Lane
                <br />
                Wilmslow
                <br />
                Cheshire
                <br />
                SK9 5AF
              </p>
              <p>Helpline number: 0303 123 1113</p>
              <p>
                Website:{' '}
                <ExternalLink href="https://www.ico.org.uk/make-a-complaint">
                  ico.org.uk/make-a-complaint
                </ExternalLink>
              </p>
            </address>
          </div>
        </div>
      </section>
    </main>
  );
}
