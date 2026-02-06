import HeroPage from "@/components/heropage";
import FloatingNav from "@/components/navbar";

export default function Home() {
  return (
    <main className="relative w-full bg-white selection:bg-zinc-200 overflow-x-hidden">
      
      {/* 1. Brighter Grid Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Changed #80808012 to #80808033 (approx 20% opacity) for a brighter look */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808033_1px,transparent_1px),linear-gradient(to_bottom,#80808033_1px,transparent_1px)] bg-[size:40px_40px]" />
        
        {/* The Mask: Controls how much of the grid shows at the center vs edges */}
        <div className="absolute inset-0 bg-white [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,transparent_0%,#fff_100%)]" />
      </div>

      <div className="relative z-50">
        <FloatingNav />
      </div>
      
      <div className="relative z-10 flex flex-col items-center pb-10">
        <HeroPage />
      </div>

    </main>
  );
}