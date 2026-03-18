import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  weight: ["300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "Casa di Roma | Authentic Italian Excellence",
  description: "Authentic Italian restaurant located in the heart of Rome.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@100..700,0..1&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${roboto.variable} font-sans antialiased overflow-x-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 flex min-h-screen flex-col`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
