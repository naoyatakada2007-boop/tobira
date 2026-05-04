import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { FeaturedMentors } from "@/components/featured-mentors";
import { AIFeatures } from "@/components/ai-features";
import { Pricing } from "@/components/pricing";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <FeaturedMentors />
        <AIFeatures />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
