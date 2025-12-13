import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Placeholder from "./pages/Placeholder";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import ChairmansMessage from "./pages/ChairmansMessage";
import OurTeam from "./pages/OurTeam";
import Locations from "./pages/Locations";
import SEEP from "./pages/SEEP";
import SkillsForIndustry from "./pages/SkillsForIndustry";
import BackhoeLoader from "./pages/BackhoeLoader";
import Scholarship from "./pages/Scholarship";
import Agriculture from "./pages/Agriculture";
import GenericPage from "./pages/GenericPage";
import Comingsoon from "./pages/comingsoon";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Index />} />

          {/* About Us Routes */}
          <Route path="/about" element={<About />} />
          <Route path="/chairmans-message" element={<ChairmansMessage />} />
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="/locations" element={<Locations />} />
          <Route
            path="/disclosure"
            element={
              <GenericPage
                title="Disclosure Statement"
                subtitle="Organizational transparency and accountability"
                color="blue"
              />
            }
          />
          <Route
            path="/approach"
            element={
              <GenericPage
                title="Our Approach"
                subtitle="How we create sustainable impact"
                color="blue"
              />
            }
          />

          {/* Activity Routes */}
          <Route path="/seep" element={<SEEP />} />
          <Route path="/skills-for-industry" element={<SkillsForIndustry />} />
          <Route path="/scholarship" element={<Scholarship />} />
          <Route
            path="/certifications"
            element={
              <GenericPage
                title="Assessment & Certifications"
                subtitle="Industry-recognized certification programs"
                color="purple"
              />
            }
          />
          <Route
            path="/employment"
            element={
              <GenericPage
                title="Employment Generation"
                subtitle="Creating career opportunities"
                color="green"
              />
            }
          />

          {/* Training Programs Routes */}
          <Route path="/backhoe-loader" element={<BackhoeLoader />} />
          <Route
            path="/agriculture"
            element={<Agriculture />}
          />
          <Route
            path="/excavator-operator"
            element={<Comingsoon />}
          />
          <Route
            path="/equipment-mechanic"
            element={<Comingsoon />}
          />
          <Route
            path="/coming-soon"
            element={<Comingsoon />}
          />

          {/* Partners Routes */}
          <Route
            path="/partners"
            element={
              <GenericPage
                title="Our Partners"
                subtitle="Organizations working together for greater impact"
                color="green"
              />
            }
          />
          <Route
            path="/employers"
            element={
              <GenericPage
                title="Employer Network"
                subtitle="Join our network of hiring partners"
                color="indigo"
              />
            }
          />

          {/* Other Routes */}
          <Route
            path="/testimonials"
            element={
              <GenericPage
                title="Testimonials & Success Stories"
                subtitle="Hear from our beneficiaries and partners"
                color="blue"
              />
            }
          />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />

          {/* Catch-all route - must be last */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
