// app/layout.tsx
import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'UKM Hub — Direktori UKM Kampus',
  description: 'Direktori Unit Kegiatan Mahasiswa menggunakan Next.js 16 dan App Router.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistSans.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-pink-50">
        <Navbar />
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-8">
          {children}
        </main>
        <footer className="border-t border-pink-200 bg-pink-100 py-5 text-center text-sm text-pink-700">
          UKM Hub &copy; 2026 — Tugas Modul 3 Praktikum Pemrograman Web
        </footer>
      </body>
    </html>
  );
}
