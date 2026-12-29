import { useState } from 'react';
import { Slider } from './ui/slider';

export default function PriceFilter({ min, max, onPriceChange }) {
  const [range, setRange] = useState([min, max]);

  const formatINR = (price) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <div className="w-full bg-white p-4 sm:p-5 rounded-2xl border border-[#DCE5F2] shadow-2xs">
      <div className="flex justify-between items-center mb-3.5">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#64748B]">
          Price Range
        </span>
        <span className="text-xs font-bold text-[#1E50A2]">
          {formatINR(range[0])} – {formatINR(range[1])}
        </span>
      </div>

      <Slider
        min={min}
        max={max}
        step={100}
        value={range}
        onValueChange={setRange}
        onValueCommit={onPriceChange}
        className="cursor-pointer"
      />
    </div>
  );
}
