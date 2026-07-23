import React from "react";

const SortDropdown = ({ sort, setSort }) => {
  return (
    <div className="relative inline-block">
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="appearance-none bg-white border border-gray-100 shadow-sm rounded-2xl px-6 py-3 pr-12 font-semibold text-gray-700 outline-none focus:ring-2 focus:ring-[#348293]/20 transition-all cursor-pointer"
      >
        <option value="newest">Newest First</option>
        <option value="budget_high">Highest Pay</option>
        <option value="budget_low">Lowest Pay</option>
      </select>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
        ↓
      </div>
    </div>
  );
};

export default SortDropdown;
