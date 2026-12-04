import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from '@/lib/site';

export default function ContactDetails() {
  return (
    <address>
      <p>
        <span className="bold">Telephone:</span> {CONTACT_PHONE_DISPLAY}
      </p>
      <p>
        <span className="bold">Email:</span>{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </address>
  );
}
