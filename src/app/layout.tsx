import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Flutter Journey', template: '%s · Flutter Journey' },
  description: 'Lộ trình học Flutter bằng tiếng Việt, từ widget đầu tiên đến phát hành ứng dụng.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="vi" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
