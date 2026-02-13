import Curve from "@/components/Curved/Demo";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero/Hero";
import Projects from "@/components/Projects";
import Scroll from "@/components/Scroll";





export default function Home() {
  return (
    <>

      <main className="bg-amber-50 text-zinc-900">
        <Hero/>
        <Scroll/>
  <Projects/>  
  <Footer/>

    
    
  
      </main>
    </>
  );
}