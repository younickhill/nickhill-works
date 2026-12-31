import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import Capabilities from "@/components/Capabilities";
import Ventures from "@/components/Ventures";
import Approach from "@/components/Approach";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Introduction />
        <Capabilities />
        <Ventures />
        <Approach />
        <Contact />
      </main>
    </div>
  );
}
