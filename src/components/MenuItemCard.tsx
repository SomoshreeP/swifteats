import { Star, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { MenuItem as MenuItemType } from '@/data/mockData';
import { toast } from 'sonner';

interface MenuItemCardProps {
  item: MenuItemType;
  restaurantName: string;
}

export function MenuItemCard({ item, restaurantName }: MenuItemCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      restaurantId: item.restaurantId,
      restaurantName,
    });
    toast.success(`${item.name} added to cart`);
  };

  return (
    <div className="group overflow-hidden rounded-xl bg-card card-shadow transition-all duration-300 hover:card-shadow-lg animate-fade-in">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <button className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-card/90 backdrop-blur transition-colors hover:bg-card">
          <Heart className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
        </button>
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-foreground leading-tight">{item.name}</h3>
          <span className="flex items-center gap-0.5 text-sm text-muted-foreground shrink-0">
            <Star className="h-3.5 w-3.5 fill-warning text-warning" />
            {item.rating}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-foreground">${item.price.toFixed(2)}</span>
          <Button size="sm" onClick={handleAddToCart} className="btn-primary-glow text-xs h-8">
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
