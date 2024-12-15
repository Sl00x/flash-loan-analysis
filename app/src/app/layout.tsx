"use client";
import { StickyNavbar } from "@/components/Navigation/NavBar";
import { store } from "@/features/store/root-store";
import { ThemeProvider } from "@material-tailwind/react";
import { Geist, Geist_Mono } from "next/font/google";
import { Provider } from "react-redux";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`bg-gray-50 ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <Provider store={store}>
            <StickyNavbar />
            <div className="p-10">{children}</div>
          </Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}
