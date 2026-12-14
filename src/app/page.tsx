import { About } from "@/components/about";
import { Approach } from "@/components/approach";
import { Company } from "@/components/company";
import { Contact } from "@/components/contact";
import { Expertise } from "@/components/expertise";
import { Hero } from "@/components/hero";
import { Ticker } from "@/components/ticker";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <Expertise />
      <About />
      <Approach />
      <Company />
      <Contact />
    </>
  );
}
