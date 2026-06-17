import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Economics from "./components/Economics";
import HowItWorks from "./components/HowItWorks";
import Protocol from "./components/Protocol";
import Features from "./components/Features";
import WhyNot from "./components/WhyNot";
import Registry from "./components/Registry";
import WhoItsFor from "./components/WhoItsFor";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <hr className="divider-dashed mx-auto max-w-6xl" />
        <Problem />
        <Economics />
        <hr className="divider-dashed mx-auto max-w-6xl" />
        <HowItWorks />
        <hr className="divider-dashed mx-auto max-w-6xl" />
        <Protocol />
        <hr className="divider-dashed mx-auto max-w-6xl" />
        <Features />
        <hr className="divider-dashed mx-auto max-w-6xl" />
        <WhyNot />
        <hr className="divider-dashed mx-auto max-w-6xl" />
        <Registry />
        <hr className="divider-dashed mx-auto max-w-6xl" />
        <WhoItsFor />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
