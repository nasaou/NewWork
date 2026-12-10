import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { ProductPreview } from "./components/ProductPreview";
import { Matching } from "./components/Matching";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-brand-100 selection:text-brand-900">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <ProductPreview />
        <Matching />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};
