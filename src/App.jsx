import React from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Community from "./components/Community";
import Classes from "./components/Classes";
import Events from "./components/Events";
import CTA from "./components/CTA";
import Interlock from "./components/Interlock";
import Retreats from "./components/Retreats";



export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Community />
      <Classes />
      <Events />
      <CTA />
      <Interlock />
      <Retreats />
      
    </>
  );
}
