import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, MapPin, Clock, DollarSign } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MenuItemCard } from '@/components/MenuItemCard';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { getRestaurantById, getMenuItemsByRestaurant, getMenuCategories } from '@/data/mockData';

export default function RestaurantPage() {
  const { id } = useParams<{ id: string }>();
  const restaurant = getRestaurantById(id || '');
  const menuItems = getMenuItemsByRestaurant(id || '');
  const categories = getMenuCategories(id || '');
  const [activeCategory, setActiveCategory] = useState('All Items');
  const { getItemCount, getTotal } = useCart();

  const filteredItems = activeCategory === 'All Items'
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  if (!restaurant) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Restaurant not found</h1>
            <Link to="/">
              <Button>Back to Home</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const itemCount = getItemCount();
  const total = getTotal();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="container py-6">
          {/* Back Button */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back</span>
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Restaurant Info & Menu */}
            <div className="lg:col-span-2 space-y-6">
              {/* Restaurant Header */}
              <div>
                <h1 className="text-3xl font-bold text-primary mb-3">{restaurant.name}</h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-warning text-warning" />
                    <span className="font-medium text-foreground">{restaurant.rating}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {restaurant.distance}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {restaurant.deliveryTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    {restaurant.priceRange}
                  </span>
                </div>
              </div>

              {/* Hero Banner */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/7]">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 gradient-hero" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-2xl md:text-3xl font-bold text-primary-foreground italic leading-tight">
                    Authentic {restaurant.cuisine} Cuisine<br />
                    Delivered to Your Door. Order Now!
                  </p>
                </div>
              </div>

              {/* About */}
              <div>
                <h2 className="text-xl font-bold text-foreground mb-2">About</h2>
                <p className="text-muted-foreground">{restaurant.description}</p>
              </div>

              {/* Category Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={activeCategory === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setActiveCategory(category)}
                    className={activeCategory === category ? 'btn-primary-glow' : ''}
                  >
                    {category}
                  </Button>
                ))}
              </div>

              {/* Menu Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredItems.map((item, index) => (
                  <div key={item.id} style={{ animationDelay: `${index * 50}ms` }}>
                    <MenuItemCard item={item} restaurantName={restaurant.name} />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Quick Menu (Desktop) */}
            <div className="hidden lg:block">
              <div className="sticky top-24 space-y-4">
                <h3 className="text-lg font-bold text-foreground">Quick Menu</h3>
                <div className="grid grid-cols-2 gap-3">
                  {menuItems.slice(0, 8).map((item) => (
                    <MenuItemCard key={item.id} item={item} restaurantName={restaurant.name} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Fixed Cart Bar */}
      {itemCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-t from-background via-background to-transparent">
          <div className="container">
            <Link to="/cart">
              <Button className="w-full h-14 text-lg font-semibold btn-primary-glow justify-between px-6">
                <span>{itemCount} items • ${total.toFixed(2)}</span>
                <span>View Cart</span>
              </Button>
            </Link>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
