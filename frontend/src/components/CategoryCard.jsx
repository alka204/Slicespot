import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/restaurants?category=${category.id}`}
      className="card group block"
    >
      <div className="aspect-square overflow-hidden relative">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <span className="text-3xl mb-2 block">{category.emoji}</span>
          <h3 className="font-display font-bold text-lg">{category.name}</h3>
        </div>
      </div>
    </Link>
  );
}
