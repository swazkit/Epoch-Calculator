import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Epoch Timestamp Converter | Unix Time Converter Tool',
  description: 'Convert Unix epoch timestamps to human-readable dates and vice versa. Fast, accurate, and easy-to-use timestamp converter with timezone support.',
  keywords: 'epoch converter, unix timestamp, time converter, epoch to date, date to epoch',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={inter.className}
      >
        {children}
      </body>
    </html>
  );
}
