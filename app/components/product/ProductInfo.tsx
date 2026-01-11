interface ProductInfoProps {
  brand: string;
  name: string;
  category?: string;
}

export default function ProductInfo({ brand, name, category }: ProductInfoProps) {
  return (
    <div className="mt-3 space-y-1">
      <p className="text-xs font-semibold text-gray-900 uppercase tracking-wide">
        {brand}
      </p>
      <p className="text-sm text-gray-600 line-clamp-2">{name}</p>
      {category && (
        <p className="text-xs text-gray-400">{category}</p>
      )}
    </div>
  );
}
