import MenuGrid from './MenuGrid.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function BestSellers() {
  return (
    <section id="best-sellers" className="bg-brand-cream py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Fan favorites"
          title="Best Sellers"
          description="Hand-breaded, golden-fried and made to order. Pick your category or search for a craving."
        />
        <div className="mt-14">
          <MenuGrid />
        </div>
      </div>
    </section>
  );
}
