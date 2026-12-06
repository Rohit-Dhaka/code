
import "./globals.css";

import Announcementbar from "@/components/layout/Announcementbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: {
    default: "My Agency | Digital Solutions & Web Development",
    template: "%s | My Agency",
  },
    icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  description:
    "We build modern websites, digital products and scalable solutions to help businesses grow.",
  keywords: [
    "Web Development",
    "Digital Agency",
    "Website Design",
    "Software Development",
    "Business Solutions",
  ],
  authors: [{ name: "My Agency" }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Announcementbar />
        <Navbar />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
