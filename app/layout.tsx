import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Header } from './header'
import { Footer } from './footer'
import { ThemeProvider } from 'next-themes'

import Particles from '@/components/blocks/Backgrounds/Particles/Particles'
import Noise from '@/components/blocks/Animations/Noise/Noise'
import { Quantum } from 'ldrs/react'
import 'ldrs/react/Quantum.css'


export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://nim-fawn.vercel.app/'),
  alternates: {
    canonical: '/'
  },
  title: {
    default: 'Nim - Personal website template',
    template: '%s | Nim'
  },
  description:  'Nim is a free and open-source personal website template built with Next.js 15, React 19 and Motion-Primitives.',
};

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export default function RootLayout({

  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} bg-white tracking-tight antialiased dark:bg-zinc-950`}
      >
        <ThemeProvider
          enableSystem={true}
          attribute="class"
          storageKey="theme"
          defaultTheme="system"
        >

            {/* 
            <div id="loader-wrapper" className='w-[100%] h-[100%] absolute top-0 left-0 flex justify-center bg-gray-800 items-center' >
            <Quantum
              size="45"
              speed="1.75"
              color="white" 
            />
            </div>
            */}

          {/* 🔮 Site-wide background effect */}
          <div className="fixed inset-0 -z-50 pointer-events-none">
            {/* Particle Background */}
            <Particles 
              particleColors={['#E4E4E4', '#A8DADC', '#B39CD0', '#FFC1CC']}
              particleCount={300}
              particleSpread={3}
              speed={0.02}
              particleBaseSize={50}
              moveParticlesOnHover={false}
              alphaParticles={true}
              disableRotation={true}
              className="w-full h-full"
              cameraDistance={20}
            />
            <Noise
                patternSize={50}
                patternScaleX={1}
                patternScaleY={1}
                patternRefreshInterval={2}
                patternAlpha={15}
              />
          </div>

          <div className="flex min-h-screen w-full flex-col font-[family-name:var(--font-inter-tight)]">
            <div className="relative mx-auto w-full max-w-screen-sm flex-1 px-4 pt-20">
              <Header />
              {children}
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
