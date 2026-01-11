import Link from "next/link";
import Container from "@/components/layout/Container";
import PageTitle from "@/components/layout/PageTitle";
import { designers } from "@/lib/data";

export const metadata = {
  title: "Designers | LUXE",
  description: "Browse all luxury designers. Shop Gucci, Prada, Balenciaga, Versace, and more.",
};

const alphabetGroups = designers.reduce((acc, designer) => {
  const firstLetter = designer.name.charAt(0).toUpperCase();
  if (!acc[firstLetter]) {
    acc[firstLetter] = [];
  }
  acc[firstLetter].push(designer);
  return acc;
}, {} as Record<string, typeof designers>);

const sortedLetters = Object.keys(alphabetGroups).sort();

export default function DesignersPage() {
  return (
    <Container className="py-6">
      <PageTitle 
        title="Designers" 
        subtitle="Browse all luxury designers"
      />

      {/* Alphabet Navigation */}
      <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-gray-200">
        {sortedLetters.map((letter) => (
          <a
            key={letter}
            href={`#${letter}`}
            className="w-8 h-8 flex items-center justify-center text-sm font-medium hover:bg-black hover:text-white transition-colors"
          >
            {letter}
          </a>
        ))}
      </div>

      {/* Designer List */}
      <div className="space-y-8">
        {sortedLetters.map((letter) => (
          <div key={letter} id={letter}>
            <h2 className="text-2xl font-bold mb-4 pb-2 border-b border-gray-200">
              {letter}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {alphabetGroups[letter].map((designer) => (
                <Link
                  key={designer.id}
                  href={`/designers/${designer.id}`}
                  className="group p-4 border border-gray-200 hover:border-black transition-colors"
                >
                  <h3 className="font-semibold text-gray-900 group-hover:underline">
                    {designer.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {designer.count} products
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Featured Designers */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-8 uppercase tracking-wide">
          Featured Designers
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {designers.slice(0, 6).map((designer) => (
            <Link
              key={designer.id}
              href={`/designers/${designer.id}`}
              className="aspect-square bg-gray-100 flex items-center justify-center p-4 hover:bg-gray-200 transition-colors"
            >
              <span className="text-sm font-bold uppercase tracking-wide text-center">
                {designer.name}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </Container>
  );
}
