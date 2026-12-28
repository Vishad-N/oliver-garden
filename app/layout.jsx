import structuredData from '../lib/structured-data';

const title = 'Villa Resort with Pool, Indore–Ujjain Road | Olive Garden';
const description = 'Private villa resort with pool and 16,000 sq. ft. garden near Indore and Ujjain. Family staycations, parties and celebrations. Call +91 92948 33000.';

// Set NEXT_PUBLIC_SITE_URL once the domain is known; until then Vercel's own production URL is used.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  openGraph: {
    type: 'website',
    siteName: 'Olive Garden & Resort',
    title,
    description,
    images: ['/assets/villa-night.jpg'],
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/assets/mark.png' },
};

export const viewport = { themeColor: '#1A3A2C' };

export default function RootLayout({ children }) {
  return (
    // the script below adds class="js" before React loads, hence suppressHydrationWarning
    <html lang="en-IN" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
        {/* served as written from public/: the build does not rewrite or minify it */}
        <link rel="stylesheet" href="/style.css?v=7" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {structuredData.map(data => (
          <script key={data['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
