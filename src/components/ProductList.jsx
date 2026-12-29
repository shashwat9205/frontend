import { API_BASE_URL } from '../config';
import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ limit, category, search, priceRange }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const activeBrand = localStorage.getItem('activeBrand') || 'Brand 1';

  useEffect(() => {
    let active = true;
    let url = `${API_BASE_URL}api/products.php?brand=${encodeURIComponent(activeBrand)}`;
    if (category && category !== 'all') {
      url += `&category=${encodeURIComponent(category)}`;
    }
    if (search) {
      url += `&search=${encodeURIComponent(search)}`;
    }
    if (priceRange) {
      url += `&min_price=${priceRange[0]}&max_price=${priceRange[1]}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data.status === 'success') {
          let fetchedProducts = data.data;
          if (limit) {
            fetchedProducts = fetchedProducts.slice(0, limit);
          }
          setProducts(fetchedProducts);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching products:', err);
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeBrand, limit, category, search, priceRange]);

  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="animate-pulse bg-white rounded-3xl border border-[#DCE5F2] overflow-hidden">
            <div className="aspect-[4/3.8] bg-[#EEF3FA]" />
            <div className="p-5 space-y-3">
              <div className="h-3 bg-[#EEF3FA] rounded w-1/2" />
              <div className="h-5 bg-[#EEF3FA] rounded w-3/4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-24 text-center col-span-full bg-white rounded-3xl border border-[#DCE5F2]">
        <h3 className="text-lg font-semibold text-[#64748B]">
          No Formulations Match This Filter
        </h3>
        <p className="text-xs text-[#94A3B8] mt-1.5">
          Try selecting another health focus or widening the price range.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
