import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ModalProvider } from '@/components/context/ModalContext';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import EnquiryModal from '@/components/forms/EnquiryModal';
import BackToTop from '@/components/layout/BackToTop';
import PageLoader from '@/components/layout/PageLoader';

export const metadata: Metadata = {
  title: 'Capital When It Matters Most | Nakadh',
  description:
    'Nakadh is a capital facilitation platform connecting businesses with private capital partners for bridge funding, working capital, and structured debt solutions.',
  icons: {
    icon: '/favicon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div
          id="nk-ssr-cover"
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9998,
            background:
              'radial-gradient(circle at 50% 45%, #0A1C32 0%, #06172B 45%, #020B18 100%)',
          }}
        />
        <PageLoader />
        <ModalProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <EnquiryModal />
          <BackToTop />
        </ModalProvider>
      </body>
    </html>
  );
}
