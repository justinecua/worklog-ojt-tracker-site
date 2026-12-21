import Navbar from "../components/Navbar";
import Hero from "../components/home/Hero";
import Screenshots from "../components/home/Screenshots";
import Features from "../components/home/Features";
import HowItWorks from "../components/home/HowItWorks";
import VideoSection from "../components/home/VideoSection";
import Comments from "../components/home/Comments";
import Requests from "../components/home/Requests";
import FAQ from "../components/home/FAQ";
import Footer from "../components/Footer";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReveal } from "../hooks/useReveal";

export default function Home() {
  usePageMeta("/");
  useReveal();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Screenshots />
        <Features />
        <HowItWorks />
        <VideoSection />
        <Comments />
        <Requests />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
