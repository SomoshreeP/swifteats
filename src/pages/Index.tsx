import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronRight } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CategoryCard } from '@/components/CategoryCard';
import { RestaurantCard } from '@/components/RestaurantCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { categories, restaurants } from '@/data/mockData';

const Index = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="container py-8 md:py-12">
            <div className="relative rounded-2xl overflow-hidden">
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80"
                  alt="Delicious food"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 gradient-hero" />
              </div>
              
              <div className="relative px-6 py-16 md:px-12 md:py-24">
                <div className="max-w-lg">
                  <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
                    Delicious{' '}
                    <span className="text-warning">Food</span>
                  </h1>
                  <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                    Delivery
                  </h2>
                  <p className="text-primary-foreground/90 text-lg mb-6">
                    Get it in 30-45 mins
                  </p>
                  <Link to="/restaurant/sushi-palace">
                    <Button size="lg" variant="secondary" className="font-semibold px-8">
                      Order Now
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="mt-6 max-w-xl mx-auto md:hidden">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search for food or restaurant"
                  className="pl-12 h-12 bg-card card-shadow border-0 text-base"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-8">
          <div className="container">
            <h2 className="text-2xl font-bold text-foreground mb-6">Browse Categories</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  isActive={activeCategory === category.id}
                  onClick={() => setActiveCategory(
                    activeCategory === category.id ? null : category.id
                  )}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Restaurants */}
        <section className="py-8">
          <div className="container">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Featured Restaurants</h2>
              <Button variant="ghost" className="text-primary gap-1">
                View All <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {restaurants.map((restaurant, index) => (
                <div key={restaurant.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <RestaurantCard restaurant={restaurant} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Top Rated Section */}
        <section className="py-8">
          <div className="container">
            <h2 className="text-2xl font-bold text-foreground mb-6">Top Rated Today</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="aspect-[4/3] rounded-xl overflow-hidden card-shadow">
                <img
                  src="https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&q=80"
                  alt="Sushi platter"
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden card-shadow">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80"
                  alt="Gourmet burger"
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden card-shadow hidden md:block">
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80"
                  alt="Pizza"
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
