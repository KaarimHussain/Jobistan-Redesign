import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/landing/hero";
import { SocialProof } from "@/components/landing/social-proof";
import { ReverseRecruiting } from "@/components/landing/reverse-recruiting";
import { Benefits } from "@/components/landing/benefits";
import { JobFeed } from "@/components/landing/job-feed";
import { Testimonials } from "@/components/landing/testimonials";
import { Footer } from "@/components/landing/footer";
import { HowItWorks } from "@/components/landing/how-it-works";
import { FeatureBento } from "@/components/landing/feature-bento";
import { EmployerPitch } from "@/components/landing/employer-pitch";
import { FAQ } from "@/components/landing/faq";
import { CTABanner } from "@/components/landing/cta-banner";

export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans text-foreground selection:bg-brand-primary/20 selection:text-brand-primary">
      <Navbar />
      <Hero />
      <SocialProof />
      <HowItWorks />
      <ReverseRecruiting />
      <FeatureBento />
      <Benefits />
      <EmployerPitch />
      <JobFeed />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Footer />
    </main>
  );
}
