import Freesection from "@/components/FreeSection/Freesection";
import GridAnimation from "@/components/GridAnimation/GridAnimation";
import Hero from "@/components/Hero/Hero";
import OurMethod from "@/components/OurMethod/OurMethod";
import Superherosection from "@/components/SuperHerosection/Superherosection";
import Whatwedo from "@/components/WhatWeDo/Whatwedo";
import Whoweare from "@/components/WHOWEARE/Whoweare";

export default function Home() {
  return (
    <div>
      <Hero />
      {/* <Whoweare /> */}


      <GridAnimation />
      {/* <Freesection /> */}
      {/* <Superherosection /> */}
      <Whatwedo/>
      <OurMethod/>
      <Whoweare />

    </div>
  );
}
