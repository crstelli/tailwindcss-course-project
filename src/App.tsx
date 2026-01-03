import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Features } from "./components/Features";
import { TabsShowcase } from "./components/TabsShowcase";
import { Pricing } from "./components/Pricing";
import { Testimonials } from "./components/Testimonials";
import { FormShowcase } from "./components/FormShowcase";
import { DataTable } from "./components/DataTable";
import { Footer } from "./components/Footer";

export function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-700">
      <Navigation />
      <main>
        <Hero />
        <Stats />
        <Features />
        <TabsShowcase />
        <Pricing />
        <Testimonials />
        <FormShowcase />
        <DataTable />
      </main>
      <Footer />
    </div>
  );
}
