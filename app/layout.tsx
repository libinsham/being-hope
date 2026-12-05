import type { Metadata } from 'next';
import '../styles/common.css';
import '../components/layout/Header.css';
export const metadata: Metadata = {
  title: 'Being Hope',
  icons: { icon: '/assets/59552f3937a8.png' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-US">
      <body>{children}</body>
    </html>
  );
}