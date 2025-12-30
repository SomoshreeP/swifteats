import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';
import { Restaurant } from '@/data/mockData';
import { Button } from '@/components/ui/button';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <div className="group overflow-hidden rounded-xl bg-card card-shadow transition-all duration-300 hover:card-shadow-lg hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-lg font-bold text-primary-foreground">{restaurant.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="flex items-center gap-1 text-sm text-primary-foreground/90">
              <Star className="h-4 w-4 fill-warning text-warning" />
              {restaurant.rating}
            </span>
            <span className="text-primary-foreground/70 text-sm">{restaurant.priceRange}</span>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            {restaurant.deliveryTime}
          </div>
          <Link to={`/restaurant/${restaurant.id}`}>
            <Button size="sm" className="btn-primary-glow">
              View
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
