import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'AutoApply AI - Automated Job Applications',
    description: 'AI that applies to jobs for you',
}

import { Providers } from '@/components/Providers'

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
            </head>
            <body className={`${inter.className} bg-background-light dark:bg-background-dark text-text-main-light dark:text-text-main-dark antialiased`}>
                <Providers>
                    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
                        {children}
                    </div>
                </Providers>
            </body>
        </html>
    )
}
