"use client";
import Image from "next/image";
import Link from "next/link";

export default function Traditions() {
  return (
    <main className="bg-gradient-to-b from-purple-900 via-pink-800 to-blue-900 text-white min-h-screen">
      {/* Navbar */}
      <header className="bg-black/60 backdrop-blur-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-3xl font-extrabold text-purple-400 italic tracking-wider">
            🌸 Traditions
          </h1>
          <ul className="flex gap-8 text-lg italic">
            <li><Link href="#home" className="hover:text-pink-400">Home</Link></li>
            <li><Link href="#about" className="hover:text-pink-400">About</Link></li>
            <li><Link href="#contact" className="hover:text-pink-400">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Home Section */}
      <section id="home" className="relative h-[80vh] flex items-center justify-center text-center">
        <Image
          src="/samra.jpg"
          alt="Samra Manak"
          layout="fill"
          objectFit="cover"
          className="z-[-1] brightness-50"
        />
        <div className="bg-black/50 p-10 rounded-2xl max-w-3xl animate-pulse">
          <h2 className="text-6xl font-extrabold text-purple-400 drop-shadow-lg">
            ✨ Samra Manak ✨
          </h2>
          <p className="text-xl mt-4 italic text-pink-200">
            Celebrating culture, beauty, and traditions across the world.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-5xl font-bold italic text-pink-400 mb-8">About Traditions</h2>
        <p className="text-lg text-gray-200 max-w-3xl mx-auto mb-10 italic">
          Every culture carries unique stories, rituals, and colors. Here we honor the richness
          of world traditions through art, attire, and celebration.  
          Experience the spirit of unity and diversity that defines humanity.
        </p>

        <div className="relative mx-auto w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border-4 border-purple-500">
          <Image
            src="/tra.jpg"
            alt="Cultural traditions"
            width={1200}
            height={700}
            className="rounded-3xl hover:scale-105 transition-transform duration-500"
          />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-5xl font-bold italic text-purple-400 mb-8">Contact Me</h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-12 italic">
          Let’s connect! Share your thoughts, stories, or just say hello.
        </p>

        <div className="max-w-lg mx-auto bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-3 rounded-md bg-black/50 text-white focus:ring-2 focus:ring-pink-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-3 rounded-md bg-black/50 text-white focus:ring-2 focus:ring-pink-400"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border p-3 rounded-md bg-black/50 text-white focus:ring-2 focus:ring-pink-400"
          ></textarea>
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white w-full py-3 rounded-full font-semibold hover:from-pink-600 hover:to-purple-600 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-6 text-center text-purple-400">
        <p className="italic">© 2025 Samra Manak — Honoring the World’s Traditions 🌍</p>
      </footer>
    </main>
  );
}
