import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import PageHeader from '@/components/PageHeader';
import ExternalLink from '@/components/ExternalLink';
import { INSTAGRAM_URL } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  path: '/gallery',
  title: 'Flower Gallery | The Flower Works West London Florist',
  description:
    'Browse photos of our fresh flower arrangements, seasonal bouquets, wreaths and tributes made by The Flower Works florist in West London.',
});

const galleryPhotos = [
  'Round funeral wreath of red roses and carnations, white and magenta orchids, pink roses and pink anthuriums',
  'Bouquet of pink and red roses, pink carnations and green-tipped chrysanthemums with eucalyptus',
  'Florist holding a large bouquet of pink roses and peonies wrapped in pink paper',
  'Florist holding a bouquet of blue-green hydrangeas, purple lisianthus and pink sweet william wrapped in brown paper',
  'Florist holding a tall bouquet of yellow chrysanthemums, mimosa and blue delphiniums',
  'Heart-shaped arrangement of pink and cream roses, white lisianthus and purple stocks with eucalyptus',
  'Funeral letter tributes in white chrysanthemums edged in pink, with a spray of pink roses, carnations and lilies',
  'Bouquet of pink, purple and yellow tulips',
  'Heart-shaped funeral tribute in white chrysanthemums with a spray of cream roses and purple lisianthus and "Brother" lettering',
  'Star-shaped tribute in white chrysanthemums with pink and yellow roses and a "forever in my heart" message',
  'Florist holding a bouquet of white chrysanthemums and peach-pink roses in pink wrapping',
  'Funeral spray of yellow roses with two red roses, fern and eucalyptus',
  'Florist holding a bouquet of red and white roses wrapped in red paper',
  'Florist outside the shop holding a bouquet of red roses, pink lilies and purple statice tied with a purple bow',
  'Round funeral wreath of cream roses, white lilies, hydrangeas, pink carnations and gypsophila with pink ribbon bows',
  'Kiss-shaped tributes in blue, pink, yellow, red and white chrysanthemums placed around a headstone',
  'Florist holding a funeral cross of white chrysanthemums with a spray of white and blue flowers',
  'Open heart tribute of cream roses, blue delphiniums and white daisies with a name in silver letters',
  'Framed photo tribute surrounded by blue roses, delphiniums and eucalyptus with "Rise in heavenly peace" lettering',
  'Florist holding a heart tribute of pink gerberas, pink roses and purple lisianthus with pink ribbon',
  'Vase of pink hydrangea and white lilies beside smaller arrangements of peach roses and pink lilies',
  'Tribute in white chrysanthemums and pink and peach carnations, decorated with pink and lilac roses and gypsophila',
  'Florist holding a bouquet of sunflowers, red roses, pink lilies and purple asters in pink wrapping',
  'Bouquet of yellow roses with trailing ivy and ivy berries',
];

export default function Gallery() {
  return (
    <main id="main-content">
      <section className="block">
        <PageHeader>Our flowers</PageHeader>
        <ul className="grid--1x4" data-animate="fade-in">
          {galleryPhotos.map((alt, i) => (
            <li key={alt} className="card gallery-card">
              <img src={`/images/gallerypic${i + 1}.webp`} alt={alt} loading="lazy" />
            </li>
          ))}
        </ul>
        <p className="gallery__text">
          Please see our{' '}
          <span className="bold">
            <ExternalLink href={INSTAGRAM_URL}>Instagram</ExternalLink>
          </span>{' '}
          for more photos.
        </p>
      </section>
    </main>
  );
}
