import Landing from "@/components/Landing/Landing";
import About from "@/components/about/About";
import WhatWEDo from "@/components/activities/WhatWeDo";
import Events from "@/components/activities/Events";
import Community from "@/components/community/Community";
import JoinAgentblazer from "@/components/join/JoinAgentblazer";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return(
    <main>
      <Landing />
      <About />
      <WhatWEDo />
      <Community />
      <Events />
      <JoinAgentblazer />
      <Footer />
    </main>
  );
}
