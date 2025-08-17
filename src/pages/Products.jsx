import { Settings2, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { useDispatch, useSelector } from "react-redux";
import Card from "../components/Card";
import { fetchProducts, setFilterProducts } from "../features/productSlice";
import { Link } from "react-router";

const Products = () => {
  const dispatch = useDispatch();
  const {filterProducts} = useSelector((state) => state.product);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortOption, setSortOption] = useState("featured");

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  useEffect(() => {
    // Sort products
    if (filterProducts) {
      let sortedProducts = filterProducts.slice()
       sortedProducts = sortedProducts.sort((a, b) => {
        switch (sortOption) {
          case "price-low":
            return a.price - b.price;
          case "price-high":
            return b.price - a.price;
          case "rating":
            return b.rating.rate - a.rating.rate;
          default:
            return 0;
        }
      });
      console.log(sortedProducts);
      
      dispatch(setFilterProducts(sortedProducts))
    }
  }, [sortOption]);
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="sm:text-2xl font-semibold">Products</h1>

          <div className="flex items-center gap-4">
            {/* Mobile filter button */}
            <button
              className="lg:hidden flex items-center gap-2 px-3 py-1 border border-gray-300 rounded-md"
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            >
              <Settings2 size={20} />
              Filters
            </button>
            {/* Sort dropdown */}
            <select
              className="px-3 py-1 border border-gray-300 rounded-md bg-white"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile filter sidebar */}
          {mobileFiltersOpen && (
            <div
              className="fixed inset-0  bg-opacity-50 z-40 lg:hidden"
              onClick={() => setMobileFiltersOpen(false)}
            >
              <div
                className="fixed inset-y-0 left-0 max-w-xs w-full bg-white shadow-xl z-50 p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold">Filters</h2>
                  <button onClick={() => setMobileFiltersOpen(false)}>
                    <X size={24} />
                  </button>
                </div>
                < Sidebar />
              </div>
            </div>
          )}

          {/* Desktop sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            < Sidebar />
          </div>

          {/* Product grid */}
          {filterProducts ? (
            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterProducts.map((product) => (
                  <Link key={product.id} to={`/product/${product.id}`}>
                    <Card product={product} />
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No products Found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
