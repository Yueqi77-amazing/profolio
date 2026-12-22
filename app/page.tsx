import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import SideNav from "@/components/SideNav";
import Starfield from "@/components/Starfield";
import MouseTrail from "@/components/MouseTrail";
import MotionController from "@/components/MotionController";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <div
      id="scroller"
      className="bg-wash text-[#1C1713] h-screen overflow-y-auto overflow-x-hidden no-scrollbar relative"
    >
      <Starfield />
      <MouseTrail />
      <CustomCursor />
      <SideNav />
      <Header />
      <MotionController>
      <main className="relative z-10">
        <section id="hero"><Hero /></section>
        <section id="about"><About /></section>
        <section id="experience"><Experience /></section>
        <section id="skills"><Skills /></section>
        <section id="projects"><Projects /></section>
        <section id="contact"><Contact /></section>
        <footer className="py-10 text-center text-xs uppercase tracking-[0.4em] text-[#1C1713]/70">
          © 2026 Yueqi Zhang
        </footer>
      </main>
      </MotionController>
    </div>
  );
}
