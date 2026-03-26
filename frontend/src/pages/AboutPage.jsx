export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-8">About SliceSpot</h1>
        <div className="card p-8 prose prose-gray max-w-none">
          <p className="text-gray-600 leading-relaxed">
            SliceSpot is your go-to platform for ordering delicious food from the best restaurants in town.
            We connect hungry food lovers with top-rated restaurants for a seamless dining experience.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            Whether you're craving pizza, burgers, pasta, or desserts, we've got you covered with fast
            delivery right to your doorstep.
          </p>
        </div>
      </div>
    </div>
  );
}
