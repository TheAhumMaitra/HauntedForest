import HeroSection from "@/components/Hero";
import Arch from "@/components/Arch";
import Fact from "@/components/Fact";
import Quotes from "@/components/Quotes";
import PhilosophicalStudies from "@/components/PhilosophicalStudies";
import Projects from "@/components/projects";
import Favourite_philsopher from "@/components/Fav_philosopher";

export default function Home() {
  return (
    <>
      <main className="min-h-screen">
        <HeroSection />
        <Arch />
        <Fact />
        <Quotes />
        <Favourite_philsopher />
        <PhilosophicalStudies />
        <Projects />
      </main>
    </>
  );
}
