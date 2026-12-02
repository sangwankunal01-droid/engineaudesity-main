import React from 'react';
import { Link } from 'react-router-dom';

const PILLARS = [
  {
    icon: 'fingerprint',
    title: 'Discreet Provenance',
    desc: 'Every vehicle undergoes forensic chassis numbering verification, telemetry log analysis, and dyno-meter validation. Zero grey-market compromises.',
  },
  {
    icon: 'flight',
    title: 'Bonded Logistics',
    desc: 'We maintain climate-controlled bonded storage facilities across Mumbai BKC, Delhi Aerocity, Bengaluru Lavelle Road, and Dubai DIFC Gate Precinct with 48-hour enclosed air/road dispatch.',
  },
  {
    icon: 'shield',
    title: '120-Point Inspection',
    desc: 'Our factory-certified master technicians conduct compression testing, hybrid high-voltage cell balancing, paint depth microscopy, and track telemetry verification.',
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      <section className="w-full px-space-md sm:px-space-xl py-space-xl max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-space-xl max-w-3xl mx-auto">
          <span className="text-xs text-primary uppercase tracking-widest font-bold">
            Heritage &amp; Atelier Philosophy
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-on-surface uppercase font-extrabold mt-1">
            Precision Luxury Dark Minimalism
          </h1>
          <p className="text-base text-on-surface-variant mt-3 leading-relaxed">
            Velocity Motors Atelier operates at the intersection of aeronautical engineering,
            discreet wealth preservation, and high-performance prestige. We serve ultra-high-net-worth
            collectors, motorsport trustees, and patrons of bespoke automotive art.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg mb-space-xl">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="p-space-lg bg-surface-container rounded-xl border border-white/5 shadow-xl"
            >
              <span className="material-symbols-outlined text-4xl text-primary mb-2">
                {pillar.icon}
              </span>
              <h3 className="font-display text-xl text-on-surface uppercase font-bold">
                {pillar.title}
              </h3>
              <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-surface-container-low rounded-xl p-space-xl border border-white/5 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-space-xl">
          <div>
            <span className="text-xs text-primary uppercase font-bold tracking-widest">
              Private Atelier Syndicate
            </span>
            <h2 className="font-display text-2xl text-on-surface uppercase font-bold mt-1">
              Book a Private Suite Consultation
            </h2>
            <p className="text-sm text-on-surface-variant max-w-xl mt-1">
              Experience physical consultations in our private suites with champagne lounge and
              bespoke materials ateliers.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-space-xl py-3.5 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase tracking-widest font-bold hover:bg-primary-fixed transition-colors shadow-lg gold-glow whitespace-nowrap"
          >
            Schedule Private Appointment
          </Link>
        </div>
      </section>
    </div>
  );
}
