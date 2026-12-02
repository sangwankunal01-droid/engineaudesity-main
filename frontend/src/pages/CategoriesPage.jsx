import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAtelier } from '../context/AtelierContext';
import { velocitySound } from '../utils/soundEngine';

export default function CategoriesPage() {
  const { cars, setFilters } = useAtelier();
  const navigate = useNavigate();

  const categories = [
    {
      id: 'supercar',
      title: 'Hypercars & Track Weapons',
      tagline: 'Carbon Monocoques • Nürburgring Telemetry • Active Aero',
      count: cars.filter((c) => c.category === 'supercar').length,
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBfT_LtdTwzhv6M_6--26_WpzKldY7wrxxUVNdGvntZ8Hueba0N5VOlBJeD2UB3_MFa9cdN5InchtSqqH1hIYajwL6Tl7-n8RbcIo7nIGm9iSymPzHZzBiPTq2qjYyGCjpU6FsJ3VN54VyMeXzmu5yVqRebmMP4qLlEU0j-hVMkZjcgy24VJnHycQGyG9QCs-x29ZdkusY4BS8m5BrqzPdSZlGoV1ovHDE1PrVseHQ',
      marques: 'Ferrari • Porsche • Lamborghini • McLaren • Maserati',
    },
    {
      id: 'sedan',
      title: 'Grand Tourers & Saloons',
      tagline: 'V12 Twin-Turbo • Mulliner Quilting • Transcontinental Grace',
      count: cars.filter((c) => c.category === 'sedan').length,
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBr4pGZej6lahDUf2_t4WfPtAXLs4Z6dtBMXXT8gAK6UT82B4rR-JVJFkYEOui2dv_3_2zF82buT0l2jhfpkUUbpTqkzCQrM0vLppq-sDbZlOiU-oBSOB1PvUZ4NGBmJHi5ENOn2F6FLSi7NQ3tAEpeP4A6AYVxWs_RJwVUPzlw3i6qPoR-XaZGcQoVNnC8mdt-NJVnwQb9bSo8YDraRs6xu2f-aLbqkPvsOEQmQLk',
      marques: 'Aston Martin • Bentley • Rolls-Royce',
    },
    {
      id: 'suv',
      title: 'Ultra-Luxury Performance SUVs',
      tagline: 'High-Velocity Ground Clearance • Wet-Clutch All-Terrain Dominance',
      count: cars.filter((c) => c.category === 'suv').length,
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCTb4Yi1IAqOXRhVAwyFUamq3K094SuGQ416BwHELgVNmFqFi_DhjoZ6iu82SehbGe-7MI3idMuXUeLUAB29wjxT-JUS0iFO5gLE2P6VNMCWQ78LtbpwuKQbsuB8SQTypPidcdZL-_qCoTMTMlXZPyif7qIVlKXaW5-S6tjh0fUNLyIRiTbrK6ttLnkFUJKOcWB16gnfgx7EplapYNfs0FTPDf_5AKZ3Jw3q2ZOrjo',
      marques: 'Aston Martin DBX707 • Lamborghini Urus • Bentley Bentayga',
    },
    {
      id: 'ev',
      title: 'Electrified & Future Architecture',
      tagline: 'Whisper Aerodynamics • Starlight Fiber Optics • Instant Torque',
      count: cars.filter((c) => c.category === 'ev').length,
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuB0EeHrvNiciDRT1lfKDQpLghN0LGESIHGQp6ZEWRssntFvA1xfo0NOv2Ll_Q_eN8Wm233cev9ObnMP7KtmxNvYlke-oQgsFmtfYpT30f4ileJjp59vAipm-rQI2RGhAUCpKNbLYY2_1ra3-2hku30775RcN3DyehwGbN6CPcqGbqj3hzKGsu_kjCjX59815qgbLB3yC7pS5gjRGEGKNKXnybAt1DbXwxK471WqY6s',
      marques: 'Rolls-Royce Spectre • Rimac • Porsche Taycan',
    },
  ];

  const handleCategorySelect = (catId) => {
    velocitySound.playClick();
    setFilters((prev) => ({ ...prev, category: catId }));
    navigate('/inventory');
  };

  return (
    <div className="flex flex-col w-full">
      <div className="w-full px-space-md sm:px-space-xl py-space-xl max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-space-xl">
          <span className="text-xs text-primary uppercase tracking-widest font-bold">
            Disciplines of Velocity
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-on-surface uppercase font-extrabold mt-1">
            Curated Atelier Portfolios
          </h1>
          <p className="text-sm text-on-surface-variant max-w-2xl mt-2 leading-relaxed">
            From Le Mans homologated aerodynamic weapons to silent monolithic electrified grand
            tourers, explore our vehicles cataloged by engineering philosophy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-xl">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategorySelect(cat.id)}
              className="group relative rounded-xl overflow-hidden bg-surface-container cursor-pointer border border-white/5 hover:border-primary transition-all duration-500 shadow-xl"
            >
              <div className="relative w-full h-72 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src={cat.image}
                  alt={cat.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-space-sm py-1 rounded-DEFAULT bg-primary text-on-primary text-[10px] uppercase font-bold tracking-widest">
                    {cat.count} Curated Allocations
                  </span>
                </div>
              </div>
              <div className="p-space-lg relative -mt-16 z-10">
                <h3 className="font-display text-2xl text-on-surface font-bold group-hover:text-primary transition-colors">
                  {cat.title}
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">{cat.tagline}</p>
                <div className="flex items-center justify-between pt-space-md mt-space-md border-t border-white/5 gap-2">
                  <span className="text-[11px] text-outline uppercase">{cat.marques}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase text-primary tracking-widest group-hover:translate-x-1 transition-transform whitespace-nowrap">
                    Explore Collection{' '}
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
