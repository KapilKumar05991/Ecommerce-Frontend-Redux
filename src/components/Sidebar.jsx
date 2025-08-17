import { ChevronDown } from 'lucide-react'
import React,{memo, useEffect, useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setFilterProducts, setProducts } from '../features/productSlice'

const Sidebar = () => {
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedRatings, setSelectedRatings] = useState([])

  const {products,filteredProducts} = useSelector(state=>state.product)
  const dispatch = useDispatch()
  
  useEffect(()=>{
    if(products){
      // Filter products based on selected filters
      const filteredProducts = products.filter((product) => {
          // Filter by price
          if (product.price < priceRange[0] || product.price > priceRange[1]) {
            return false
          }
          // Filter by category
          if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
            return false
          }
          // Filter by rating
          if (selectedRatings.length > 0) {
            const passesRatingFilter = selectedRatings.some((minRating) => product.rating.rate >= minRating)
            if (!passesRatingFilter) {
              return false
            }
          }
          return true
        })
      dispatch(setFilterProducts(filteredProducts))
    }
  },[selectedCategories,selectedRatings,priceRange])
  // Toggle category selection
  const toggleCategory = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category))
    } else {
      setSelectedCategories([...selectedCategories, category])
    }
  }

  // Toggle rating selection
  const toggleRating = (rating) => {
    if (selectedRatings.includes(rating)) {
      setSelectedRatings(selectedRatings.filter((r) => r !== rating))
    } else {
      setSelectedRatings([...selectedRatings, rating])
    }
  }

  // Clear all filters
  const clearFilters = () => {
    setPriceRange([0, 1000])
    setSelectedCategories([])
    setSelectedRatings([])
    dispatch(setFilterProducts(products))
  }

  const categories = ["Men's Clothing", "Women's Clothing", "Jewelery", "Electronics"]

  return (
    <div className="w-full space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Filters</h3>
        <button
          className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-100 mb-4"
          onClick={clearFilters}
        >
          Clear All
        </button>
      </div>

      {/* Category Filter */}
      <div className="border-b pb-4">
        <div
          className="flex justify-between items-center cursor-pointer py-2"
          onClick={() => document.getElementById("category-content").classList.toggle("hidden")}
        >
          <h4 className="font-medium">Category</h4>
          <ChevronDown size={24}/>
        </div>
        <div id="category-content" className="mt-2 space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <input
                type="checkbox"
                id={`category-${category}`}
                checked={selectedCategories.includes(category.toLowerCase())}
                onChange={() => toggleCategory(category.toLowerCase())}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor={`category-${category}`} className="text-sm font-medium text-gray-700">
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="border-b pb-4">
        <div
          className="flex justify-between items-center cursor-pointer py-2"
          onClick={() => document.getElementById("price-content").classList.toggle("hidden")}
        >
          <h4 className="font-medium">Price Range</h4>
          <ChevronDown size={24} />
        </div>
        <div id="price-content" className="mt-2 space-y-4">
          <div className="flex flex-col space-y-2">
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number.parseInt(e.target.value)])}
              className="w-full"
            />
            <div className="flex items-center justify-between">
              <span className="text-sm">${priceRange[0]}</span>
              <span className="text-sm">${priceRange[1]}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="border-b pb-4">
        <div
          className="flex justify-between items-center cursor-pointer py-2"
          onClick={() => document.getElementById("rating-content").classList.toggle("hidden")}
        >
          <h4 className="font-medium">Rating</h4>
          <ChevronDown size={24} />
        </div>
        <div id="rating-content" className="mt-2 space-y-2">
          {[4, 3, 2].map((rating) => (
            <div key={rating} className="flex items-center space-x-2">
              <input
                type="checkbox"
                id={`rating-${rating}`}
                checked={selectedRatings.includes(rating)}
                onChange={() => toggleRating(rating)}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor={`rating-${rating}`} className="text-sm font-medium text-gray-700">
                {rating}★ & Above
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default memo(Sidebar)