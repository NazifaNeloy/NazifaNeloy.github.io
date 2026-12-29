import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Join from "@/components/Join";
import Motion from "@/components/Motion";
import Navbar from "@/components/Navbar";
import ProjectFolders from "@/components/ProjectFolders";
import ToolStack from "@/components/ToolStack";

export default function Home() {
  return (
    <div id="top">
      <a href="#main" className="sr-only z-50 rounded-lg bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <ToolStack />
        <ProjectFolders />
        <Join />
      </main>
      <Footer />
      <Motion />
    </div>
  );
}
