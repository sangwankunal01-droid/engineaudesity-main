import React, { useState } from 'react';
import { useAtelier } from '../context/AtelierContext';

export default function AddCarModal() {
  const { addCarOpen, setAddCarOpen, submitNewCar } = useAtelier();

  const [name, setName] = useState('');
  const [marque, setMarque] = useState('');
  const [variant, setVariant] = useState('');
  const [priceINR, setPriceINR] = useState('95000000');
  const [power, setPower] = useState('864');
  const [acceleration, setAcceleration] = useState('2.7');
  const [topSpeed, setTopSpeed] = useState('355');
  const [category, setCategory] = useState('supercar');
  const [powertrainType, setPowertrainType] = useState('combustion');
  const [imageUrl, setImageUrl] = useState(
    'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80'
  );
  const [description, setDescription] = useState(
    'Bespoke lightweight track edition with titanium monocoque and verified delivery mileage.'
  );

  if (!addCarOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitNewCar({
      name,
      marque,
      variant,
      priceINR,
      power,
      acceleration,
      topSpeed,
      category,
      powertrainType,
      imageUrl,
      description,
    });
    setName('');
    setMarque('');
    setVariant('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-space-md">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={() => setAddCarOpen(false)}
      />
      <div className="relative w-full max-w-2xl bg-surface-container rounded-xl border border-primary/30 shadow-2xl p-space-lg sm:p-space-xl flex flex-col gap-space-md z-10 max-h-[92vh] overflow-y-auto gold-glow">
        <div className="flex items-center justify-between pb-2 border-b border-white/5">
          <div>
            <span className="text-[10px] text-primary uppercase font-bold tracking-widest block">
              Atelier Fleet Expansion
            </span>
            <h3 className="font-display text-2xl text-on-surface uppercase font-bold">
              Allocate New Hypercar to Fleet
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setAddCarOpen(false)}
            className="p-1 rounded text-outline hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-space-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-outline uppercase font-bold">Model Name *</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Pagani Utopia"
                className="bg-surface-container-lowest text-xs py-2 px-3 rounded-DEFAULT border border-white/5 text-on-surface focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-outline uppercase font-bold">
                Marque / Brand *
              </label>
              <input
                required
                value={marque}
                onChange={(e) => setMarque(e.target.value)}
                placeholder="Pagani"
                className="bg-surface-container-lowest text-xs py-2 px-3 rounded-DEFAULT border border-white/5 text-on-surface focus:border-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-outline uppercase font-bold">
                Specification Variant *
              </label>
              <input
                required
                value={variant}
                onChange={(e) => setVariant(e.target.value)}
                placeholder="Atelier V12 Carbon Track Spec"
                className="bg-surface-container-lowest text-xs py-2 px-3 rounded-DEFAULT border border-white/5 text-on-surface focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-outline uppercase font-bold">
                Allocation Valuation (INR) *
              </label>
              <input
                required
                type="number"
                value={priceINR}
                onChange={(e) => setPriceINR(e.target.value)}
                className="bg-surface-container-lowest text-xs py-2 px-3 rounded-DEFAULT border border-white/5 text-on-surface focus:border-primary font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-space-sm">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-outline uppercase font-bold">
                Horsepower (HP) *
              </label>
              <input
                required
                type="number"
                value={power}
                onChange={(e) => setPower(e.target.value)}
                className="bg-surface-container-lowest text-xs py-2 px-3 rounded-DEFAULT border border-white/5 text-on-surface focus:border-primary font-mono"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-outline uppercase font-bold">
                0-100 Sprint (s) *
              </label>
              <input
                required
                type="number"
                step="0.1"
                value={acceleration}
                onChange={(e) => setAcceleration(e.target.value)}
                className="bg-surface-container-lowest text-xs py-2 px-3 rounded-DEFAULT border border-white/5 text-on-surface focus:border-primary font-mono"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-outline uppercase font-bold">
                Top Speed (km/h) *
              </label>
              <input
                required
                type="number"
                value={topSpeed}
                onChange={(e) => setTopSpeed(e.target.value)}
                className="bg-surface-container-lowest text-xs py-2 px-3 rounded-DEFAULT border border-white/5 text-on-surface focus:border-primary font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-space-sm">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-outline uppercase font-bold">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-surface-container-lowest text-xs py-2 px-3 rounded-DEFAULT border border-white/5 text-on-surface focus:border-primary cursor-pointer"
              >
                <option value="supercar">Supercars &amp; Track</option>
                <option value="sedan">Grand Tourers &amp; Saloons</option>
                <option value="suv">Performance SUVs</option>
                <option value="ev">Electrified Hyper-EV</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-outline uppercase font-bold">Powertrain</label>
              <select
                value={powertrainType}
                onChange={(e) => setPowertrainType(e.target.value)}
                className="bg-surface-container-lowest text-xs py-2 px-3 rounded-DEFAULT border border-white/5 text-on-surface focus:border-primary cursor-pointer"
              >
                <option value="combustion">Combustion (ICE)</option>
                <option value="hybrid">Electrified (Hybrid PHEV)</option>
                <option value="electric">Electric (BEV)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-outline uppercase font-bold">
              Exterior Image URL
            </label>
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="bg-surface-container-lowest text-xs py-2 px-3 rounded-DEFAULT border border-white/5 text-on-surface focus:border-primary font-mono text-[11px]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-outline uppercase font-bold">
              Atelier Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-surface-container-lowest text-xs p-2 rounded-DEFAULT border border-white/5 text-on-surface focus:border-primary h-16 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-DEFAULT bg-primary text-on-primary text-xs uppercase tracking-widest font-bold hover:bg-primary-fixed transition-colors shadow-lg gold-glow mt-1"
          >
            Mint &amp; Register Allocation in Atelier Engine
          </button>
        </form>
      </div>
    </div>
  );
}
