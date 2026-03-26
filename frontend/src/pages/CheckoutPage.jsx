import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../firebase/orders';

export default function CheckoutPage() {
  const { cart, cartTotal, removeFromCart, updateQuantity, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePlaceOrder = async () => {
    if (!user || cart.length === 0) return;
    setError('');
    setLoading(true);
    try {
      const order = await createOrder(user.uid, cart, cartTotal);
      clearCart();
      navigate('/order-success', { state: { order }, replace: true });
    } catch (err) {
      setError(err.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-display font-bold text-gray-900 mb-8">Checkout</h1>

        {cart.length === 0 ? (
          <div className="card p-12 text-center">
            <p className="text-gray-600 text-lg mb-4">Your cart is empty.</p>
            <Link to="/restaurants" className="btn-primary inline-block">
              Browse Restaurants
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="card overflow-hidden">
              <h2 className="text-xl font-display font-bold p-4 border-b bg-gray-50">Order Summary</h2>
              <div className="divide-y divide-gray-100">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-primary-600 font-medium">${item.price.toFixed(2)} each</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold text-sm"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold text-sm"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="ml-2 text-accent-tomato text-sm font-medium"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-right font-bold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6 flex justify-between items-center">
              <span className="text-xl font-bold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-primary-600">${cartTotal.toFixed(2)}</span>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
                {error}
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/restaurants" className="btn-secondary flex-1 text-center">
                Continue Shopping
              </Link>
              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="btn-primary flex-1 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
