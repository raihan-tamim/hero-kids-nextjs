import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import NextAuthProvider from "@/provider/NextAuthProvider";


const poppins = Poppins({
  weight: ["100", "200", "400", "500", "600", '800']
})




export const metadata = {
  metadataBase: new URL("https://hero-kids-blush.vercel.app"),

  title: {
    default: "Herokidz",
    template: "%s | Herokidz",
  },

  description:
    "Discover premium toys, educational games, action figures, puzzles, and kids' accessories at HeroKidz. Shop quality products that inspire creativity, imagination, and fun.",

  applicationName: "Herokidz",

  keywords: [
    "HeroKidz",
    "Toy Store",
    "Kids Store",
    "Educational Toys",
    "Children Toys",
    "Action Figures",
    "Puzzles",
    "Building Blocks",
    "Kids Accessories",
    "Online Toy Shop",
    "Next.js Ecommerce",
  ],

  authors: [
    {
      name: "HeroKidz",
      url: "https://hero-kids-blush.vercel.app",
    },
  ],

  creator: "HeroKidz",

  publisher: "HeroKidz",

  category: "E-commerce",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hero-kids-blush.vercel.app",
    siteName: "Herokidz",

    title: "Herokidz | Premium Kids Toys & Accessories",

    description:
      "Explore HeroKidz for premium toys, educational games, puzzles, action figures, and fun products for children of all ages.",

    images: [
      {
        url: "/images/og-home.png",
        width: 1200,
        height: 630,
        alt: "HeroKidz Homepage",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Herokidz | Premium Kids Toys & Accessories",

    description:
      "Discover educational toys, games, action figures, and premium kids products at HeroKidz.",

    images: ["/images/og-home.png"],
  },

  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },

  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <NextAuthProvider>
      <html
      lang="en"
      className={`${poppins.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="py-2 w-11/12 mx-auto">
          <Navbar></Navbar>
        </header>
        <main className="py-2 w-11/12 mx-auto min-h-[calc(100vh-301px)]" >
          {children}
        </main>
        <footer>
          <Footer></Footer>
        </footer>
      </body>
    </html>
    </NextAuthProvider>
    
  );
}
