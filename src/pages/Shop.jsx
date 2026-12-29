import { API_BASE_URL } from '../config';
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ProductList from '../components/ProductList';
import PriceFilter from '../components/PriceFilter';

const Shop = () => {
  const [priceRange, setPriceRange] = useState([200, 15000]);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const urlCategory = queryParams.get('category');
  const urlSearch = queryParams.get('search');

  const [selectedCategory, setSelectedCategory] = useState(urlCategory || 'all');
  const [searchQuery, setSearchQuery] = useState(urlSearch || '');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    localStorage.setItem('activeBrand', 'Brand 1');
    fetch(API_BASE_URL + 'api/categories.php')
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'success') {
          setCategories(data.data);
        }
      })
      .catch((err) => console.error('Error fetching categories:', err));
  }, []);

  useEffect(() => {
    Promise.resolve().then(() => {
      setSelectedCategory(urlCategory || 'all');
      if (urlSearch !== null) {
        setSearchQuery(urlSearch);
      }
    });
  }, [urlCategory, urlSearch]);

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#111827]">
      {/* Airy Header Section */}
      <section className="pt-12 pb-8 md:pt-16 md:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl space-y-2.5">
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.25em] text-[#1E50A2]">
                {selectedCategory !== 'all' ? selectedCategory : 'Clinical Protocols'}
              </span>
              <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#111827] leading-tight">
                Shop Collection
              </h1>
              <p className="text-[#525E70] text-sm sm:text-base leading-relaxed">
                Targeted liposomal and chelated formulations engineered for cellular longevity and daily vitality.
              </p>
            </div>

            <div className="w-full md:w-80 shrink-0">
              <PriceFilter
                min={200}
                max={15000}
                onPriceChange={(newRange) => setPriceRange(newRange)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clean Sticky Category Pill Bar */}
      <section className="sticky top-[106px] z-30 bg-[#FAF9F6]/92 backdrop-blur-md border-y border-[#E5E1D8] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`whitespace-nowrap text-xs font-semibold tracking-wide px-5 py-2.5 rounded-full transition-all cursor-pointer border ${
                selectedCategory === 'all'
                  ? 'bg-[#1E50A2] text-white border-[#1E50A2] shadow-xs'
                  : 'bg-white text-[#4B5563] border-[#DCE5F2] hover:border-[#1E50A2]/40 hover:text-[#1E50A2]'
              }`}
            >
              All Products
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={`whitespace-nowrap text-xs font-semibold tracking-wide px-5 py-2.5 rounded-full transition-all cursor-pointer border ${
                  selectedCategory === cat.name
                    ? 'bg-[#1E50A2] text-white border-[#1E50A2] shadow-xs'
                    : 'bg-white text-[#4B5563] border-[#DCE5F2] hover:border-[#1E50A2]/40 hover:text-[#1E50A2]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductList
            category={selectedCategory}
            search={searchQuery}
            priceRange={priceRange}
          />
        </div>
      </section>
    </div>
  );
};

export default Shop;
