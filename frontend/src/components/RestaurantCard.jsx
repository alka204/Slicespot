import { Link } from 'react-router-dom';

export default function RestaurantCard({ restaurant }) {
  return (
    <Link to={`/restaurant/${restaurant.id}/menu`} className="card block group">
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 px-2 py-1 bg-white/95 backdrop-blur rounded-lg flex items-center gap-1 text-sm font-semibold text-gray-800">
          <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          {restaurant.rating}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-display font-bold text-lg text-gray-900 group-hover:text-primary-600 transition-colors">
          {restaurant.name}
        </h3>
        <p className="text-gray-500 text-sm mt-1">{restaurant.address}</p>
        <p className="text-primary-600 font-medium text-sm mt-2">{restaurant.deliveryTime} • Delivery</p>
      </div>
    </Link>
  );
}
