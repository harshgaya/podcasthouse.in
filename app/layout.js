import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://podcasthouse.in/"), // Replace with your actual domain
  title: "PodcastHouse: Podcast Space for Rent in Hyderabad",
  description:
    "PodcastHouse offers premium podcast studio space for rent in Hyderabad, equipped with professional cameras, high-quality microphones, and a comfortable recording environment.",
  keywords:
    "PodcastHouse, Podcast Studio Hyderabad, Podcast Space for Rent, Podcast Equipment, Hyderabad Podcast Recording, Studio Rental, Professional Podcast Setup, Sony Camera, High Quality Microphone",
  authors: [{ name: "PodcastHouse", url: "https://podcasthouse.in/" }],
  creator: "PodcastHouse: Podcast Space for Rent in Hyderabad",
  openGraph: {
    title: "PodcastHouse: Podcast Space for Rent in Hyderabad",
    description:
      "Premium podcast recording studio in Hyderabad with professional equipment, comfortable seating, and a creative environment for your podcast journey.",
    url: "https://podcasthouse.in/",
    type: "website",
    siteName: "PodcastHouse",
    images: [
      {
        url: "/podcasthouse-logo.png", // Put this logo inside /public
        width: 1200,
        height: 630,
        alt: "PodcastHouse Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@PodcastHouse",
    title: "PodcastHouse: Podcast Space for Rent in Hyderabad",
    description:
      "Your perfect podcast recording space in Hyderabad. High-quality mics, Sony cameras, and a creative studio environment.",
    images: ["/podcasts.png"],
  },
  icons: {
    icon: "/podcasts.png", // Favicon/logo
    apple: "/podcasts.png",
  },
  alternates: {
    canonical: "https://podcasthouse.in/",
    languages: {
      en: "https://podcasthouse.in/",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
