import React from "react";
import Image from "next/image";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
import { HeroParallax } from "@/components/ui/hero-parallax";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { Download } from "lucide-react";
import { PrivacyFlow } from "@/components/ui/privacy-flow";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 overflow-hidden selection:bg-blue-500/30">

      {/* 1. HERO PARALLAX (Uses your portrait images perfectly) */}
      <HeroParallax products={parallaxProducts} />

      {/* 2. MAIN CTA AREA */}
      <div className="flex flex-col items-center justify-center -mt-20 relative z-30 pb-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px] pointer-events-none" />
        <a
          href="https://github.com/smokinthunder/pill-time-public"
          className="group relative inline-flex h-16 items-center justify-center overflow-hidden rounded-full bg-blue-600 px-12 font-medium text-white shadow-2xl transition-all duration-300 hover:bg-blue-700 hover:scale-105 focus:outline-none"
        >
          <div className="absolute inset-0 flex h-full w-full justify-center transform-[skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:transform-[skew(-12deg)_translateX(100%)]">
            <div className="relative h-full w-8 bg-white/20" />
          </div>
          <Download className="mr-2 h-5 w-5" />
          <span className="text-lg font-bold tracking-wide">Download APK Free</span>
        </a>
        <p className="mt-4 text-zinc-400 text-sm">v1.0.0 • Android • No Ads</p>
      </div>


      {/* 4. CONTAINER SCROLL (Giant Phone View) */}
      <div className="flex flex-col overflow-hidden">
        <ContainerScroll
          titleComponent={
            <>
              <h1 className="text-4xl font-semibold text-zinc-100">
                Your Health Data <br />
                <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none text-transparent bg-clip-text bg-linear-to-b from-blue-400 to-blue-700">
                  Secured Locally.
                </span>
              </h1>
            </>
          }
        >
          <Image
            src="/images/dashboard-dark.jpg"
            alt="Pill Time Dashboard"
            height={1200}
            width={600}
            className="mx-auto rounded-2xl object-contain h-full w-full object-top"
            draggable={false}
          />
        </ContainerScroll>
      </div>

      {/* 4. FEATURE WALKTHROUGH (STICKY SCROLL) - Replaces Bento Grid */}
      <div className="py-20 bg-zinc-950">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-20 text-zinc-100">
          A tour of the <span className="text-blue-500">Experience.</span>
        </h2>
        {/* Pass content to Sticky Scroll */}
        <StickyScroll content={content} />
      </div>

      {/* 5. PRIVACY ARCHITECTURE FLOW */}
      <PrivacyFlow />
      {/* 3. TECH STACK (New Section) */}
      <div className="py-20 flex flex-col items-center justify-center bg-zinc-950">
        <h3 className="text-zinc-500 text-sm font-bold uppercase tracking-widest mb-10">
          Powered by Modern Tech
        </h3>
        <div className="h-40 rounded-md flex flex-col antialiased bg-zinc-950 items-center justify-center relative overflow-hidden">
          <InfiniteMovingCards
            items={techStack}
            direction="right"
            speed="slow"
          />
        </div>
      </div>

    </main>
  );
}

// --- DATA CONFIGURATION ---

const techStack = [
  { quote: "Seamless native performance", name: "Expo", title: "Framework", image: "https://cdn.simpleicons.org/expo/ffffff" },
  { quote: "Type-safe database", name: "Drizzle ORM", title: "Database", image: "https://cdn.simpleicons.org/drizzle/C5F74F" },
  { quote: "Local-first storage", name: "SQLite", title: "Storage", image: "https://cdn.simpleicons.org/sqlite/003B57" },
  { quote: "Zero-latency UI", name: "React Native", title: "Library", image: "https://cdn.simpleicons.org/react/61DAFB" },
  { quote: "Edge Proxy Security", name: "Cloudflare", title: "Security", image: "https://cdn.simpleicons.org/cloudflare/F38020" },
  { quote: "Utility-first styling", name: "NativeWind", title: "Styling", image: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
];

const parallaxProducts = [
  { title: "Dashboard", link: "#", thumbnail: "/images/dashboard-dark.jpg" },
  { title: "Add Medicine", link: "#", thumbnail: "/images/add-dark.jpg" },
  { title: "AI Chat", link: "#", thumbnail: "/images/chat-dark.jpg" },
  { title: "History", link: "#", thumbnail: "/images/history-dark.jpg" },
  { title: "Profile", link: "#", thumbnail: "/images/profile-dark.jpg" },
  { title: "Hub", link: "#", thumbnail: "/images/hub-dark.jpg" },

  { title: "Light Mode", link: "#", thumbnail: "/images/dashboard.jpg" },
  { title: "Add Light", link: "#", thumbnail: "/images/add.jpg" },
  { title: "Chat Light", link: "#", thumbnail: "/images/chat.jpg" },
  { title: "History Light", link: "#", thumbnail: "/images/history.jpg" },
  { title: "Profile Light", link: "#", thumbnail: "/images/profile.jpg" },
  { title: "Hub Light", link: "#", thumbnail: "/images/hub.jpg" },

  { title: "Secure Splash", link: "#", thumbnail: "/images/splash.jpg" },
  { title: "Safe Data", link: "#", thumbnail: "/images/dashboard-dark.jpg" },
  { title: "Encrypted", link: "#", thumbnail: "/images/profile-dark.jpg" },
];

// Content for Sticky Scroll (Text + Image Pairings)
const content = [
  {
    title: "Offline Dashboard",
    description:
      "See your schedule instantly. No loading spinners, no 'Connecting...' messages. The database lives on your phone, so it works even in a basement or on a flight.",
    content: (
      <div className="h-full w-full flex items-center justify-center bg-zinc-900">
        <Image
          src="/images/dashboard-dark.jpg"
          width={300}
          height={600}
          className="h-full w-full object-contain p-2"
          alt="dashboard demo"
        />
      </div>
    ),
  },
  {
    title: "Private AI Assistant",
    description:
      "Ask health questions like 'Can I take Aspirin with coffee?' without fear. Your questions are routed through an anonymous proxy, so not even the AI provider knows who you are.",
    content: (
      <div className="h-full w-full flex items-center justify-center bg-zinc-900">
        <Image
          src="/images/chat-dark.jpg"
          width={300}
          height={600}
          className="h-full w-full object-contain p-2"
          alt="chat demo"
        />
      </div>
    ),
  },
  {
    title: "Smart Inventory",
    description:
      "Never run out of pills again. The app automatically subtracts from your stock when you log a dose and sends you a notification when you're running low.",
    content: (
      <div className="h-full w-full flex items-center justify-center bg-zinc-900">
        <Image
          src="/images/hub-dark.jpg"
          width={300}
          height={600}
          className="h-full w-full object-contain p-2"
          alt="inventory demo"
        />
      </div>
    ),
  },
  {
    title: "Detailed History",
    description:
      "Your doctor loves data. Export a full adherence report to show exactly when you took your medication over the last month.",
    content: (
      <div className="h-full w-full flex items-center justify-center bg-zinc-900">
        <Image
          src="/images/history-dark.jpg"
          width={300}
          height={600}
          className="h-full w-full object-contain p-2"
          alt="history demo"
        />
      </div>
    ),
  },
];