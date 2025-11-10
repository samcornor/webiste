export default function SchemaMarkup() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Psychologist',
    name: 'Dr. Sarah Martinez',
    image: 'https://sarahmartinez.com/dr-martinez.jpg',
    '@id': 'https://sarahmartinez.com',
    url: 'https://sarahmartinez.com',
    telephone: '+1-555-123-4567',
    email: 'contact@sarahmartinez.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Wellness Ave, Suite 200',
      addressLocality: 'San Francisco',
      addressRegion: 'CA',
      postalCode: '94102',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 37.7882579,
      longitude: -122.4194155,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '10:00',
        closes: '15:00',
      },
    ],
    priceRange: '$$',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '127',
    },
    description:
      'Licensed Clinical Psychologist providing compassionate, evidence-based therapy for anxiety, depression, trauma, and relationship challenges.',
    medicalSpecialty: [
      'Clinical Psychology',
      'Cognitive Behavioral Therapy',
      'Trauma Therapy',
      'Couples Counseling',
    ],
    areaServed: {
      '@type': 'City',
      name: 'San Francisco',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
