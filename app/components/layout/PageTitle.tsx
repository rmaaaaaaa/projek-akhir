interface PageTitleProps {
  title: string;
  subtitle?: string;
  itemCount?: number;
}

export default function PageTitle({ title, subtitle, itemCount }: PageTitleProps) {
  return (
    <div className="py-6 border-b border-gray-200 mb-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 uppercase tracking-wide">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 text-sm text-gray-600">{subtitle}</p>
      )}
      {itemCount !== undefined && (
        <p className="mt-2 text-sm text-gray-500">{itemCount} items</p>
      )}
    </div>
  );
}
