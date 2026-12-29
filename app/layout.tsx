import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Baseline Tennis Club', description: 'Eight clay courts. One white line.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
