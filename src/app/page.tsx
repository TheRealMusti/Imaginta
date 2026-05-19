import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { HorizonDivider } from "@/components/ui/HorizonDivider";
import { StoryBlock } from "@/components/ui/StoryBlock";
import { Footer } from "@/components/layout/Footer";

/* Below-fold sections — dynamically imported to reduce initial JS bundle */
const UseCases = dynamic(() =>
  import("@/components/sections/UseCases").then((m) => ({ default: m.UseCases }))
);
const ClientVoices = dynamic(() =>
  import("@/components/sections/ClientVoices").then((m) => ({ default: m.ClientVoices }))
);
const Process = dynamic(() =>
  import("@/components/sections/Process").then((m) => ({ default: m.Process }))
);
const TechStack = dynamic(() =>
  import("@/components/sections/TechStack").then((m) => ({ default: m.TechStack }))
);
const Hosting = dynamic(() =>
  import("@/components/sections/Hosting").then((m) => ({ default: m.Hosting }))
);
const Vision = dynamic(() =>
  import("@/components/sections/Vision").then((m) => ({ default: m.Vision }))
);
const BookingSection = dynamic(() =>
  import("@/components/sections/BookingSection").then((m) => ({ default: m.BookingSection }))
);
const Contact = dynamic(() =>
  import("@/components/sections/Contact").then((m) => ({ default: m.Contact }))
);
import { ChatPopup } from "@/components/ui/ChatPopup";

// <Solutions /> temporarily removed — replace with Metrics section
// The component is preserved at components/sections/Solutions.tsx

export default function Home() {
  return (
      <main className="relative min-h-screen bg-background text-white/90 selection:bg-accent-teal/30">
        <Navbar />

        <StoryBlock>
          <Hero />
        </StoryBlock>

        <HorizonDivider />

        <StoryBlock>
          <About />
        </StoryBlock>

        <HorizonDivider />

        <StoryBlock>
          <Services />
        </StoryBlock>

        <HorizonDivider />

        <StoryBlock>
          <UseCases />
        </StoryBlock>

        <HorizonDivider />

        <StoryBlock>
          <ClientVoices />
        </StoryBlock>

        <HorizonDivider />

        <StoryBlock>
          <Process />
        </StoryBlock>

        <HorizonDivider />

        <StoryBlock>
          <TechStack />
        </StoryBlock>

        <HorizonDivider />

        <StoryBlock>
          <Hosting />
        </StoryBlock>

        <HorizonDivider />

        <StoryBlock>
          <Vision />
        </StoryBlock>

        <HorizonDivider />

        <StoryBlock>
          <BookingSection />
        </StoryBlock>

        <HorizonDivider />

        <StoryBlock>
          <Contact />
        </StoryBlock>

        <ChatPopup />

        <Footer />
      </main>
  );
}
