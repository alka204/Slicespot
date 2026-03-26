import { Link, useLocation } from 'react-router-dom';

export default function OrderSuccessPage() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center px-4">
        <div className="card p-12 text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-display font-bold text-gray-900 mb-2">Thank you!</h1>
          <p className="text-gray-600 mb-6">Your order has been placed successfully.</p>
          <Link to="/restaurants" className="btn-primary inline-block">
            Browse Restaurants
          </Link>
        </div>
      </div>
    );
  }

  const { orderId, items, total } = order;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card overflow-hidden">
          <div className="bg-primary-500 p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl font-display font-bold text-white mb-2">Order Confirmed!</h1>
            <p className="text-orange-100 text-lg">Thank you for your order.</p>
          </div>

          <div className="p-8">
            <div className="mb-8 p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-500 mb-1">Order ID</p>
              <p className="text-xl font-display font-bold text-primary-600 font-mono">{orderId}</p>
            </div>

            <h2 className="text-lg font-display font-bold text-gray-900 mb-4">Order Details</h2>
            <div className="divide-y divide-gray-100 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 py-4 first:pt-0">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-gray-500 text-sm">
                      ${item.price.toFixed(2)} × {item.quantity}
                    </p>
                  </div>
                  <div className="font-bold text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center py-4 border-t border-gray-200">
              <span className="text-lg font-bold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-primary-600">${total.toFixed(2)}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link to="/restaurants" className="btn-primary flex-1 text-center">
                Order More
              </Link>
              <Link to="/" className="btn-secondary flex-1 text-center">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
