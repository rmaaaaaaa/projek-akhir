interface ProductPriceProps {
  price: number;
  salePrice?: number;
  currency?: string;
}

export default function ProductPrice({ 
  price, 
  salePrice, 
  currency = "Rp" 
}: ProductPriceProps) {
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat("id-ID").format(value);
  };

  const discountPercentage = salePrice 
    ? Math.round(((price - salePrice) / price) * 100) 
    : 0;

  return (
    <div className="mt-2 flex items-center gap-2 flex-wrap">
      {salePrice ? (
        <>
          <span className="text-sm font-semibold text-red-600">
            {currency} {formatPrice(salePrice)}
          </span>
          <span className="text-sm text-gray-400 line-through">
            {currency} {formatPrice(price)}
          </span>
          <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-0.5 rounded">
            -{discountPercentage}%
          </span>
        </>
      ) : (
        <span className="text-sm font-semibold text-gray-900">
          {currency} {formatPrice(price)}
        </span>
      )}
    </div>
  );
}
