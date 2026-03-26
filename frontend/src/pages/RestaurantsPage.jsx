import { useSearchParams } from 'react-router-dom';
import { useState, useMemo } from 'react';
import RestaurantCard from '../components/RestaurantCard';
import { restaurants, categories } from '../data/mockData';

export default function RestaurantsPage() {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const query = searchParams.get('q') || '';
  const [selectedCategory, setSelectedCategory] = useState(categoryFilter || 'all');

  const filteredRestaurants = useMemo(() => {
    let result = restaurants;
    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter((r) => r.category === selectedCategory);
    }
    if (query) {
      const q = query.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.address.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q)
      );
    }
    return result;
  }, [selectedCategory, query]);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-8">
          Restaurants
        </h1>
        
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-1 ${
                selectedCategory === cat.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span>{cat.emoji}</span> {cat.name}
            </button>
          ))}
        </div>

        {filteredRestaurants.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <p className="text-xl">No restaurants found.</p>
            <p className="mt-2">Try a different category or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
