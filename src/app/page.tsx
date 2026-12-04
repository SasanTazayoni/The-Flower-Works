import type { Metadata } from 'next';
import { preload } from 'react-dom';
import { pageMetadata } from '@/lib/metadata';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/site';
import RippleLink from '@/components/RippleLink';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';

export const metadata: Metadata = pageMetadata({
  path: '/',
  title: 'The Flower Works | West London Florist & Flower Delivery',
  description:
    "The Flower Works is a family-run florist in Shepherd's Bush, West London. Fresh seasonal bouquets, wreaths, funeral tributes and local delivery.",
});

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Florist',
  name: SITE_NAME,
  url: SITE_URL,
  telephone: '0208 960 7114',
  email: 'theflowerworks@live.com',
  image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '24A North Pole Road',
    addressLocality: 'London',
    postalCode: 'W10 6QL',
    addressCountry: 'GB',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 51.5195,
    longitude: -0.2296,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '15:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '13:00',
    },
  ],
  sameAs: ['https://www.instagram.com/flowerworksw10/'],
};

const heroImages = [
  { href: '/images/hero-image.webp', media: '(min-width: 1025px)' },
  { href: '/images/hero-image-medium.webp', media: '(min-width: 429px) and (max-width: 1024px)' },
  { href: '/images/hero-image-small.webp', media: '(max-width: 428px)' },
];

export default function Home() {
  for (const { href, media } of heroImages) {
    preload(href, { as: 'image', fetchPriority: 'high', media });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <main id="main-content">
        <section>
          <div className="hero-wrapper">
            <div className="hero__container">
              <h1 className="hero__heading">The Flower Works</h1>
            </div>
          </div>
        </section>
        <section className="block">
          <div className="container" data-animate="fade-in">
            <header className="block__header">
              <h2>A little about us</h2>
            </header>
            <p>
              The Flower Works is a premier floral destination that brings the beauty of nature to
              life. With a passion for flowers and a commitment to exceptional craftsmanship, we
              curate stunning floral arrangements that captivate the senses. Our dedicated team of
              skilled florists combines artistic flair with a deep understanding of botanicals,
              ensuring that each arrangement tells a unique story. From vibrant bouquets to elegant
              centerpieces, we strive to create unforgettable floral experiences for every occasion.
              With our unwavering commitment to quality and customer satisfaction, The Flower Works
              is your go-to source for exquisite flowers that speak the language of love,
              celebration, and heartfelt emotions.
            </p>
          </div>
          <div className="button__container container">
            <RippleLink href="/about">About</RippleLink>
            <RippleLink href="/contact">Contact</RippleLink>
          </div>
        </section>
        <section className="block--grey">
          <div className="container" data-animate="fade-in">
            <header className="block__header">
              <h2>Our flowers and services</h2>
            </header>
            <p>
              The Flower Works is an esteemed floral service that specialises in crafting heartfelt
              funeral arrangements and also offers a wide array of other beautiful floral creations
              for various occasions. Their diverse range of services includes{' '}
              <span className="bold">
                stunning bouquets priced between £30 and £100, elegant wreaths ranging from £50 to
                £100, and artful oasis arrangements available at £40 to £150.
              </span>{' '}
              The prices are influenced by the changing seasons, ensuring that each arrangement
              captures the essence of the time of year. Whether you&apos;re seeking a vibrant spring
              bouquet or a festive winter wreath, The Flower Works meticulously tailors their
              offerings to suit different needs and occasions. For more comprehensive details, feel
              free to explore the services section.
            </p>
          </div>
          <div className="button__container container">
            <RippleLink href="/gallery">Gallery</RippleLink>
            <RippleLink href="/services">Services</RippleLink>
          </div>
        </section>
        <section className="block">
          <div className="container">
            <header className="block__header">
              <h2>Testimonials</h2>
            </header>
            <TestimonialsCarousel />
          </div>
        </section>
      </main>
    </>
  );
}
