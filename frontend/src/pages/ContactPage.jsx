export default function ContactPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-8">Contact Us</h1>
        <div className="card p-8">
          <p className="text-gray-600 mb-6">
            Have questions or feedback? We'd love to hear from you.
          </p>
          <div className="space-y-4">
            <p className="text-gray-700">
              <span className="font-semibold">Email:</span> support@slicespot.com
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Phone:</span> 1-800-SLICE-SPOT
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Address:</span> 123 Food Street, Restaurant City
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
