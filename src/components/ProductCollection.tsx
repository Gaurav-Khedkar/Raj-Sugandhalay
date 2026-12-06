import React from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type Product, type ProductCategory } from '../data/catalog';
import { filterProducts } from '../utils/fragranceUtils';
import { TiltProductCard } from './TiltProductCard';

interface ProductCollectionProps {
  selectedCategory: 'All' | ProductCategory;
  onSelectCategory: (category: 'All' | ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function ProductCollection({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onSelectProduct,
}: ProductCollectionProps) {
  const filteredProducts = filterProducts(PRODUCTS, selectedCategory, searchQuery);
  const hasActiveFilters = selectedCategory !== 'All' || searchQuery.trim().length > 0;

  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="bg-[#F2EAE0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8C6820]">
              The Fragrance Atelier
            </p>
            <h2
              id="collections-heading"
              className="mt-3 font-display text-balance text-3xl font-medium leading-tight text-[#1A110B] sm:text-5xl"
            >
              Signature Incense & Sacred Offerings
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52463D]">
              Each blend is composed from natural wood powders, pure floral absolutes, and temple
              resins—rolled slowly for an effortless, lingering fragrance.
            </p>
          </div>

          {/* Inline Product Search */}
          <div className="w-full lg:max-w-sm">
            <label htmlFor="collection-search-input" className="sr-only">
              Search products by fragrance or note
            </label>
            <div className="relative flex items-center border-b border-[#1E1916]/25 bg-[#FAF6F0]/75 px-3.5 transition-colors focus-within:border-[#8C6820]">
              <Search className="h-4 w-4 shrink-0 text-[#8C6820]" aria-hidden="true" />
              <input
                id="collection-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by scent, note, or ritual..."
                className="h-12 w-full bg-transparent px-3 text-sm text-[#1E1916] placeholder:text-[#6B5A4B]/70 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="flex h-8 w-8 items-center justify-center text-[#6B5A4B] hover:text-[#1A110B]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter fragrances by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-y border-[#1E1916]/10 py-4"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`min-h-10 px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#1A110B] text-[#DFC27E]'
                    : 'bg-transparent text-[#52463D] hover:bg-[#1A110B]/8 hover:text-[#1A110B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Results Meta Line */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B5A4B]">
          <p className="tabular-nums" data-testid="catalog-count">
            Showing <strong className="font-semibold text-[#1A110B]">{filteredProducts.length}</strong>{' '}
            of {PRODUCTS.length} handcrafted fragrances
            {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                onSearchChange('');
              }}
              className="font-medium text-[#8C6820] underline underline-offset-4 hover:text-[#1A110B]"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Product Grid or Clean Empty State */}
        {filteredProducts.length > 0 ? (
          <div
            data-testid="product-grid"
            className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {filteredProducts.map((product) => (
              <TiltProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 border border-[#1E1916]/12 bg-[#FAF6F0] px-6 py-16 text-center">
            <h3 className="font-display text-2xl font-medium text-[#1A110B]">
              No fragrances matched your selection
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#52463D]">
              Try exploring another scent family or clearing your search term to view our complete
              collection of sandalwood, floral, and dhoop blends.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                onSearchChange('');
              }}
              className="mt-6 inline-flex min-h-11 items-center justify-center bg-[#1A110B] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#DFC27E] transition-colors hover:bg-[#2E1F14]"
            >
              View All Fragrances
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
