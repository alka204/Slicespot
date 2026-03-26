import { useParams, Link } from 'react-router-dom';
import FoodCard from '../components/FoodCard';
import { restaurants, getMenuByRestaurant } from '../data/mockData';

export default function MenuPage() {
  const { restaurantId } = useParams();
  const restaurant = restaurants.find((r) => r.id === restaurantId);
  const menu = getMenuByRestaurant(restaurantId);

  if (!restaurant) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Restaurant not found</h1>
          <Link to="/restaurants" className="text-primary-600 mt-4 inline-block">Back to Restaurants</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/restaurants" className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-6 font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Restaurants
        </Link>

        <div className="flex flex-col md:flex-row gap-6 mb-10">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full md:w-64 h-48 md:h-40 object-cover rounded-2xl shadow-lg"
          />
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900">{restaurant.name}</h1>
            <p className="text-gray-500 mt-1">{restaurant.address}</p>
            <div className="flex items-center gap-4 mt-3">
              <span className="flex items-center gap-1 text-amber-600 font-semibold">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {restaurant.rating}
              </span>
              <span className="text-gray-600">{restaurant.deliveryTime}</span>
            </div>
          </div>
        </div>

        <h2 className="text-xl font-display font-bold text-gray-900 mb-6">Menu</h2>
        <div className="space-y-4">
          {menu.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
