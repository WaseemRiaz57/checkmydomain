import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Mesh gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 100% 0%, rgba(204, 255, 0, 0.12) 0%, transparent 50%)",
        }}
      />

      {/* Floating domain badges */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
        <div className="absolute top-[15%] left-[5%] glass-card !rounded-md px-3 py-1 text-[10px] font-bold text-lime rotate-[-12deg]">
          .COM
        </div>
        <div className="absolute top-[65%] left-[12%] glass-card !rounded-md px-3 py-1 text-[10px] font-bold text-lime rotate-[10deg]">
          .AI
        </div>
        <div className="absolute top-[30%] right-[10%] glass-card !rounded-md px-3 py-1 text-[10px] font-bold text-lime rotate-[5deg]">
          .IO
        </div>
      </div>

      <div className="relative pt-24 pb-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-8">
            <span className="w-1 h-1 bg-lime rounded-full" />
            NOW LIVE IN BETA
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium text-white leading-tight mb-8 tracking-tight">
            Secure Your Digital Identity.{" "}
            <span className="text-lime">Instantly.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            Discover, validate, and register your perfect domain with AI-driven
            precision and speed.
          </p>

          {/* CTA */}
          <div className="flex flex-col items-center gap-6">
            <a href="/tool" className="btn-lime !px-10 !py-5 !text-lg !rounded-lg hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(204,255,0,0.6)]">
              Try CheckMyDomain Free{" "}
              <ArrowUpRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Stats Card */}
        <div className="max-w-4xl mx-auto mt-20 relative">
          <div className="glass-card !rounded-3xl p-8 border-white/10 glow-lime">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Progress bars */}
              <div className="space-y-8">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                    <span>MANUAL SEARCH</span>
                    <span>FRUSTRATING</span>
                  </div>
                  <div className="h-4 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-white/20 w-1/4" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold tracking-widest text-lime uppercase">
                    <span>AI DISCOVERY</span>
                    <span>INSTANT SUCCESS</span>
                  </div>
                  <div className="h-4 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-lime w-full shadow-[0_0_20px_#CCFF00]" />
                  </div>
                </div>
              </div>

              {/* 5x stat */}
              <div className="text-center md:text-left md:pl-12 md:border-l border-white/10">
                <div className="text-6xl font-medium text-white mb-2">
                  5x <span className="font-light text-slate-400">faster</span>
                </div>
                <p className="text-sm text-slate-400">
                  Launch your project sooner
                  <br />
                  with effortless naming.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
