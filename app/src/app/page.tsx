import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Research } from "@/components/research";
import { Experience } from "@/components/experience";
import { Stack } from "@/components/stack";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Research />
        <Experience />
        <Stack />
      </main>
      <Footer />
    </div>
  );
}
