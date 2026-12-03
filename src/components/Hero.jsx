import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const slides = [
  {
    image: '/projects/ahero-countryside-villa/Aerial View.webp',
    label: 'Residential Excellence',
    title: 'Actualizing your',
    subtitle: 'world through innovation.',
  },
  {
    image: '/projects/sega-maisonette/Aerial View.webp',
    label: 'Architectural Vision',
    title: 'Precision in every',
    subtitle: 'structural detail.',
  },
  {
    image: '/projects/eldoret-kapseret-villa/193703 (1).webp',
    label: 'Modern Living',
    title: 'Building for a',
    subtitle: 'greener tomorrow.',
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));
  const prev = () => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1));

  return (
    <section id="home" className="relative h-screen min-h-[700px] w-full overflow-hidden bg-dark">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-all duration-1000 ease-out ${
            i === current ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-110 rotate-1'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.label}
            className="h-full w-full object-cover brightness-[0.4] contrast-[1.1]"
            loading={i === 0 ? "eager" : "lazy"}
            {...(i === 0 ? { fetchpriority: "high" } : { fetchpriority: "low" })}
          />
          {/* Intense Glow Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent"></div>
          <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-[160px] animate-pulse"></div>
        </div>
      ))}

      {/* Content */}
      <div className="container relative z-20 h-full flex flex-col justify-center">
        <div className="max-w-4xl">
          <p className="flex items-center gap-3 mb-6 animate-fade-in">
            <span className="w-12 h-px bg-gray-400"></span>
            <span className="text-white/70 text-xs font-bold uppercase tracking-[0.3em]">{slides[current].label}</span>
          </p>

          <h1 className="text-4xl md:text-6xl lg:text-8xl text-white leading-[1.1] md:leading-[1.02] font-display font-bold tracking-tight mb-8 animate-fade-in-up" style={{ animationDelay: '0.25s', animationFillMode: 'backwards' }}>
            {slides[current].title}
            <br />
            <span className="text-gradient italic">{slides[current].subtitle}</span>
          </h1>

          <div className="flex flex-wrap items-center gap-6 animate-fade-in-up" style={{ animationDelay: '0.5s', animationFillMode: 'backwards' }}>
            <a href="#portfolio" className="btn btn-blue px-10 py-5">
              Explore Portfolio
              <ArrowRight className="ml-3" size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Slide Navigation */}
      <div className="absolute bottom-12 right-12 z-30 flex items-center gap-4">
        <button
          onClick={prev}
          className="w-14 h-14 border border-white/10 flex items-center justify-center text-white/50 hover:border-white hover:text-white transition-all duration-300 hover:shadow-2xl hover:bg-white/5"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={next}
          className="w-14 h-14 border border-white/10 flex items-center justify-center text-white/50 hover:border-white hover:text-white transition-all duration-300 hover:shadow-2xl hover:bg-white/5"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Progress Indicator */}
      <div className="absolute bottom-0 left-0 right-0 z-30 bg-black/40 backdrop-blur-md border-t border-white/5">
        <div className="container py-6">
          <div className="flex items-center justify-between gap-12">
            {slides.map((slide, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="flex-1 group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${i === current ? 'text-white' : 'text-white/20'}`}>
                    0{i + 1}
                  </span>
                  <span className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${i === current ? 'text-white' : 'text-white/20'}`}>
                    {slide.label}
                  </span>
                </div>
                <div className="h-[2px] w-full bg-white/5 overflow-hidden">
                  <div
                    className={`h-full bg-white transition-all duration-[6000ms] ease-linear ${
                      i === current ? 'w-full' : 'w-0'
                    }`}
                  ></div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
