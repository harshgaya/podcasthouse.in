// app/page.js
import Image from "next/image";
import {
  FaPodcast,
  FaMicrophoneAlt,
  FaVideo,
  FaUsers,
  FaWhatsapp,
  FaRegStar,
} from "react-icons/fa";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-800 via-indigo-700 to-purple-800 py-6 flex flex-col items-center shadow-lg px-4 text-center">
        <div className="flex items-center gap-3">
          <FaPodcast size={40} />
          <h1 className="text-3xl font-extrabold tracking-wide">
            PodcastHouse
          </h1>
        </div>
        <p className="mt-2 text-sm text-gray-200 font-light">
          Podcast Space for rent in Hyderabad
        </p>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-black via-purple-900 to-black py-20 px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          🎙 Turn Your Podcast Dreams into Reality
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-300">
          Professional studio space, premium equipment, and expert guidance —
          all in one place.
        </p>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 text-center max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold mb-4 text-purple-400">About Us</h3>
        <p className="text-gray-300 mb-8">
          Based in Hyderabad, PodcastHouse is designed for creators who want the
          best. We offer a quiet, soundproof space with top-tier audio and video
          gear, so your podcast sounds and looks professional every time.
          Whether you’re just starting out or running a full production, we’re
          here to help you shine.
        </p>
      </section>

      {/* Services */}
      <section className="bg-gradient-to-b from-gray-900 to-gray-950 py-16 px-6">
        <h3 className="text-3xl font-bold text-center mb-12 text-purple-400">
          Our Services
        </h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              icon: <FaMicrophoneAlt size={40} className="text-pink-400" />,
              title: "Pro Audio Gear",
              desc: "Record with high-end microphones for crystal clear sound.",
            },
            {
              icon: <FaVideo size={40} className="text-blue-400" />,
              title: "HD Video Capture",
              desc: "Capture your podcast in stunning high definition.",
            },
            {
              icon: <FaUsers size={40} className="text-green-400" />,
              title: "Guest-Friendly Space",
              desc: "Comfortable seating for you and your guests.",
            },
          ].map((service, i) => (
            <div
              key={i}
              className="bg-gray-800 hover:bg-purple-800 transition-all duration-300 rounded-xl p-6 text-center shadow-xl hover:scale-105"
            >
              <div className="mb-4 flex justify-center">{service.icon}</div>
              <h4 className="text-xl font-semibold mb-2">{service.title}</h4>
              <p className="text-gray-300">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gear Images */}
      <section className="py-16 px-6">
        <h3 className="text-3xl font-bold text-center mb-12 text-purple-400">
          Our Gear
        </h3>
        <div className="flex flex-wrap gap-8 justify-center">
          {[
            { src: "/sony.webp", alt: "Sony Camera", label: "Sony Camera" },
            {
              src: "/rode.webp",
              alt: "High Quality Microphone",
              label: "High-Quality Mic",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-gray-800 p-4 rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={320}
                height={220}
                className="rounded-lg object-cover"
              />
              <p className="mt-3 font-semibold text-center">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-b from-gray-900 to-gray-950 py-16 px-6">
        <h3 className="text-3xl font-bold text-center mb-12 text-purple-400">
          What Our Clients Say
        </h3>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {[
            {
              review:
                "The best podcast studio in Hyderabad! Everything from equipment to ambiance is top-notch.",
              name: "Ravi, Podcaster",
            },
            {
              review:
                "The staff was so supportive. They made sure our first recording was smooth.",
              name: "Ananya, Creator",
            },
          ].map((t, i) => (
            <div
              key={i}
              className="bg-gray-800 p-6 rounded-xl shadow-lg hover:bg-purple-800 transition-all duration-300"
            >
              <FaRegStar className="text-yellow-400 mb-3" size={24} />
              <p className="text-gray-300 italic mb-4">"{t.review}"</p>
              <p className="font-semibold">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-800 via-indigo-700 to-purple-800 text-center py-8 px-4 text-sm">
        <p className="mb-2 font-semibold">
          📍 Flat 401, VNR Royal Apartments, Street - 12, Nallakunta, Hyderabad
          - 500044
        </p>
        <p className="mb-2 flex justify-center items-center gap-2">
          <FaWhatsapp /> WhatsApp/Call:{" "}
          <a href="https://wa.me/917995914765" className="underline">
            7995914765
          </a>
        </p>
        <p>📧 Email: contact@podcasthouse.com</p>
        <p className="mt-4 text-gray-200">
          © {new Date().getFullYear()} PodcastHouse. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
