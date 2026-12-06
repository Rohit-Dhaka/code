
import "./globals.css";

import Announcementbar from "../src/components/layout/Announcementbar";
import Navbar from "../src/components/layout/Navbar";
import Footer from "../src/components/layout/Footer";

export const metadata = {
  title: {
    default: "MyAgency | Digital Solutions & Web Development",
    template: "%s | MyAgency",
  },
  description:
    "We build modern websites, digital products and scalable solutions to help businesses grow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
     <div className="sticky top-0 z-[100] w-full">
  <Announcementbar />
  <Navbar />
</div>

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
