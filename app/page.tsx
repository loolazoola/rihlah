import { Header } from '@/components/header';
import { HeroSection } from '@/components/sections/hero';
import { PackagesSection } from '@/components/sections/packages';
import { FAQSection } from '@/components/sections/faq';
import { ContactSection } from '@/components/sections/contact';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="w-full bg-white dark:bg-slate-950">
      <Header />
      <div id="home" className="pt-16 sm:pt-20">
        <HeroSection />
      </div>
      <div id="packages">
        <PackagesSection />
      </div>
      <div id="faq">
        <FAQSection />
      </div>
      <div id="contact">
        <ContactSection />
      </div>
      <Footer />
    </main>
  );
}
