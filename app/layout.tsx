import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '图片版：请相信我 - 看图猜真假',
  description: '图片版：一人看图、四人猜测、找真凶',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
