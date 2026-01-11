import Link from "next/link";
import ProductImage from "./ProductImage";
import ProductInfo from "./ProductInfo";
import ProductPrice from "./ProductPrice";

interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  salePrice?: number;
  image: string;
  hoverImage?: string;
  slug: string;
  category?: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <article className="relative">
        <ProductImage
          src={product.image}
          alt={product.name}
          hoverSrc={product.hoverImage}
        />
        <ProductInfo
          brand={product.brand}
          name={product.name}
          category={product.category}
        />
        <ProductPrice
          price={product.price}
          salePrice={product.salePrice}
        />
      </article>
    </Link>
  );
}
