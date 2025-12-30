import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/landing/hero";
import { SocialProof } from "@/components/landing/social-proof";
import { ReverseRecruiting } from "@/components/landing/reverse-recruiting";
import { Benefits } from "@/components/landing/benefits";
import { JobFeed } from "@/components/landing/job-feed";
import { Testimonials } from "@/components/landing/testimonials";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans text-gray-900 selection:bg-brand-primary/20 selection:text-brand-primary">
      <Navbar />
      <Hero />
      <SocialProof />
      <ReverseRecruiting />
      <Benefits />
      <JobFeed />
      <Testimonials />
      <Footer />
    </main>
  );
}
