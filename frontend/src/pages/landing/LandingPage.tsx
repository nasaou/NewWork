import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { ProductPreview } from "./components/ProductPreview";
import { Testimonials } from "./components/Testimonials";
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
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};
