import Freesection from "@/components/FreeSection/Freesection";
import Hero from "@/components/Hero/Hero";
import Superherosection from "@/components/SuperHerosection/Superherosection";
import Whoweare from "@/components/WHOWEARE/Whoweare";

export default function Home() {
  return (
    <div>
      <Hero />
      {/* <Whoweare /> */}

      <Freesection />
      <Superherosection />
      <Whoweare />

    </div>
  );
}
