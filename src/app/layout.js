import './globals.css'
import { Inter, JetBrains_Mono } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollProgress from '@/components/ScrollProgress'
import ChatBot from '@/components/ChatBot'
import Providers from '@/components/Providers'
import Shortcuts from '@/components/Shortcuts'
import { SITE_NAME, SITE_DESCRIPTION } from '@/utils/constants'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

const SITE_URL = 'https://jaswanth-ram-nagabhyrava.vercel.app'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} | Data Analyst Portfolio`,
  description: SITE_DESCRIPTION,
  icons: { icon: '/favicon.ico' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Data Analyst Portfolio`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Data Analyst Portfolio`,
    description: SITE_DESCRIPTION,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}try{var c=localStorage.getItem('calm');if(c==='1'||(c===null&&window.matchMedia('(prefers-reduced-motion: reduce)').matches))document.documentElement.classList.add('calm')}catch(e){}" }} />
      </head>
      <body className="font-sans noise-overlay">
        <Providers>
          <ScrollProgress />
          <Header />
          <main className="min-h-screen relative">
            {children}
          </main>
          <Footer />
          <ChatBot />
          <Shortcuts />
        </Providers>
      </body>
    </html>
  )
}
