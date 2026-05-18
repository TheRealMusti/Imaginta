"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Solutions } from "@/components/sections/Solutions";
import { Process } from "@/components/sections/Process";
import { TechStack } from "@/components/sections/TechStack";
import { Hosting } from "@/components/sections/Hosting";
import { UseCases } from "@/components/sections/UseCases";
import { Vision } from "@/components/sections/Vision";
import { ClientVoices } from "@/components/sections/ClientVoices";
import { BookingSection } from "@/components/sections/BookingSection";
import { Contact } from "@/components/sections/Contact";
import { HorizonDivider } from "@/components/ui/HorizonDivider";
import { StoryBlock } from "@/components/ui/StoryBlock";
import { Footer } from "@/components/layout/Footer";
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
          <Solutions />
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
        
        <Footer />
      </main>
  );
}
