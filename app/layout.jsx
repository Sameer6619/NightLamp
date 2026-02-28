import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  metadataBase: new URL('https://nightlampstudios.vercel.app'),
  title: {
    default: 'NightLamp Studios | Crafting Worlds Beyond the Light',
    template: '%s | NightLamp Studios'
  },
  description:
    'NightLamp Studios showcases its upcoming horror game and modular environment assets for Unreal Engine creators.',
  keywords: [
    'NightLamp Studios',
    'horror game',
    'modular building kit',
    'Unreal Engine assets',
    'indie game studio'
  ],
  openGraph: {
    title: 'NightLamp Studios',
    description: 'Crafting Worlds Beyond the Light.',
    url: 'https://nightlampstudios.vercel.app',
    siteName: 'NightLamp Studios',
    locale: 'en_US',
    type: 'website'
  },
  icons: {
    icon: '/favicon.svg'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
