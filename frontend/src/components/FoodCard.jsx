import { useCart } from '../context/CartContext';

export default function FoodCard({ item }) {
  const { addToCart } = useCart();

  return (
    <div className="card flex flex-col sm:flex-row gap-4 p-4 sm:p-0">
      <div className="sm:w-40 sm:min-w-[160px] aspect-square sm:aspect-auto sm:h-40 overflow-hidden rounded-xl">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 flex flex-col justify-between py-2 sm:py-4 sm:pr-4">
        <div>
          <h3 className="font-display font-bold text-lg text-gray-900">{item.name}</h3>
          <p className="text-gray-500 text-sm mt-1">{item.description}</p>
        </div>
        <div className="flex items-center justify-between mt-4">
          <span className="text-primary-600 font-bold text-xl">₹{item.price.toFixed(2)}</span>
          <button
            onClick={() => addToCart(item)}
            className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl transition-colors text-sm"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
