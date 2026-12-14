import './globals.css'
import './skins.css'
import { Inter, JetBrains_Mono, Source_Serif_4 } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollProgress from '@/components/ScrollProgress'
import Lazy from '@/components/Lazy'
import Providers from '@/components/Providers'
import Shortcuts from '@/components/Shortcuts'
import { SITE_NAME, SITE_DESCRIPTION, PERSONAL_INFO } from '@/utils/constants'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-serif',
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

const PERSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PERSONAL_INFO.name,
  jobTitle: 'Data Analyst',
  url: SITE_URL,
  address: { '@type': 'PostalAddress', addressLocality: 'Baltimore', addressRegion: 'MD', addressCountry: 'US' },
  worksFor: { '@type': 'Organization', name: 'Rishi Inc' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'University of Maryland, Baltimore County' },
    { '@type': 'CollegeOrUniversity', name: 'Hindustan Institute of Technology and Science' },
  ],
  sameAs: [PERSONAL_INFO.linkedin, PERSONAL_INFO.github],
  knowsAbout: ['SQL', 'Python', 'Power BI', 'Tableau', 'Supply chain analytics', 'Data quality', 'CRM and ERP data integration'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-skin="notebook" className={`${inter.variable} ${jetbrainsMono.variable} ${sourceSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{var k=localStorage.getItem('skin');document.documentElement.setAttribute('data-skin',['notebook','terminal','blueprint','executive'].indexOf(k)>-1?k:'notebook')}catch(e){document.documentElement.setAttribute('data-skin','notebook')}try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}try{var c=localStorage.getItem('calm');if(c==='1'||(c===null&&window.matchMedia('(prefers-reduced-motion: reduce)').matches))document.documentElement.classList.add('calm')}catch(e){}try{var f=localStorage.getItem('fs');if(f==='1')document.documentElement.style.fontSize='112.5%';if(f==='2')document.documentElement.style.fontSize='125%'}catch(e){}" }} />
      </head>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_LD) }} />
        <Providers>
          <ScrollProgress />
          <Header />
          <main className="min-h-screen relative">
            {children}
          </main>
          <Footer />
          <Lazy />
          <Shortcuts />
        </Providers>
      </body>
    </html>
  )
}
