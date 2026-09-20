import Landing from "@/components/Landing/page";
import About from "@/components/about/page";
import WhatWEDo from "@/components/whatwedo/page";
import Events from "@/components/activities/page";
import Community from "@/components/community/page";
import JoinAgentBlazer from "@/components/join/page";
import Footer from "@/components/footer/page";

export default function Home() {
  return(
    <main>
      <Landing />
      <About />
      <WhatWEDo />
      <Community />
      <Events />
      <JoinAgentBlazer />
      <Footer />
    </main>
  );
}
