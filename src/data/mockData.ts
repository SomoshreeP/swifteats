export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  priceRange: string;
  deliveryTime: string;
  distance: string;
  cuisine: string;
  description: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  category: string;
  restaurantId: string;
}

export const categories: Category[] = [
  { id: '1', name: 'Pizza', icon: '🍕' },
  { id: '2', name: 'Sushi', icon: '🍣' },
  { id: '3', name: 'Burgers', icon: '🍔' },
  { id: '4', name: 'Desserts', icon: '🧁' },
  { id: '5', name: 'Chinese', icon: '🥡' },
  { id: '6', name: 'Mexican', icon: '🌮' },
];

export const restaurants: Restaurant[] = [
  {
    id: 'sushi-palace',
    name: 'Sushi Palace',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80',
    rating: 4.8,
    priceRange: '$$$',
    deliveryTime: '35-45 min',
    distance: '2.5 km',
    cuisine: 'Japanese',
    description: 'Sushi Palace offers a traditional yet contemporary take on Japanese cuisine, using only the freshest ingredients to craft exquisite sushi, sashimi, and hot dishes. Experience the art of Japanese dining in every bite.',
  },
  {
    id: 'mama-mia-pizza',
    name: 'Mama Mia Pizza',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    rating: 4.5,
    priceRange: '$$',
    deliveryTime: '30-45 min',
    distance: '1.8 km',
    cuisine: 'Italian',
    description: 'Authentic Italian pizzas made with love using traditional recipes passed down through generations.',
  },
  {
    id: 'burger-spot',
    name: 'The Burger Spot',
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80',
    rating: 4.5,
    priceRange: '$$',
    deliveryTime: '25-40 min',
    distance: '1.2 km',
    cuisine: 'American',
    description: 'Juicy, handcrafted burgers made with premium beef and fresh ingredients.',
  },
];

export const menuItems: MenuItem[] = [
  // Sushi Palace items
  { id: 'sp-1', name: 'California Roll', price: 12.99, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80', rating: 4.5, category: 'Sushi', restaurantId: 'sushi-palace' },
  { id: 'sp-2', name: 'Pho Bowl', price: 15.99, image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&q=80', rating: 4.7, category: 'Popular', restaurantId: 'sushi-palace' },
  { id: 'sp-3', name: 'Soda', price: 3.99, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80', rating: 4.3, category: 'Drinks', restaurantId: 'sushi-palace' },
  { id: 'sp-4', name: 'Cheesecake', price: 8.99, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80', rating: 4.6, category: 'Desserts', restaurantId: 'sushi-palace' },
  { id: 'sp-5', name: 'Spicy Tuna Roll', price: 12.99, image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&q=80', rating: 4.5, category: 'Sushi', restaurantId: 'sushi-palace' },
  { id: 'sp-6', name: 'Dragon Roll', price: 12.99, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80', rating: 4.3, category: 'Sushi', restaurantId: 'sushi-palace' },
  { id: 'sp-7', name: 'Miso Soup', price: 3.99, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80', rating: 4.3, category: 'Popular', restaurantId: 'sushi-palace' },
  { id: 'sp-8', name: 'Edamame', price: 5.99, image: 'https://images.unsplash.com/photo-1564894809611-1742fc40ed80?w=400&q=80', rating: 4.6, category: 'Popular', restaurantId: 'sushi-palace' },
  { id: 'sp-9', name: 'Gyoza', price: 7.99, image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80', rating: 4.5, category: 'Popular', restaurantId: 'sushi-palace' },
  { id: 'sp-10', name: 'Teriyaki Chicken Bowl', price: 14.99, image: 'https://images.unsplash.com/photo-1569058242567-93de6f36f8eb?w=400&q=80', rating: 4.4, category: 'Popular', restaurantId: 'sushi-palace' },
  { id: 'sp-11', name: 'Green Tea Ice Cream', price: 6.99, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&q=80', rating: 4.6, category: 'Desserts', restaurantId: 'sushi-palace' },
  { id: 'sp-12', name: 'Sake', price: 12.99, image: 'https://images.unsplash.com/photo-1516100882582-96c3a05fe590?w=400&q=80', rating: 4.6, category: 'Drinks', restaurantId: 'sushi-palace' },
  
  // Mama Mia Pizza items
  { id: 'mm-1', name: 'Margherita Pizza', price: 14.99, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80', rating: 4.7, category: 'Pizza', restaurantId: 'mama-mia-pizza' },
  { id: 'mm-2', name: 'Pepperoni Pizza', price: 16.99, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80', rating: 4.6, category: 'Pizza', restaurantId: 'mama-mia-pizza' },
  { id: 'mm-3', name: 'Garlic Bread', price: 5.99, image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=400&q=80', rating: 4.4, category: 'Popular', restaurantId: 'mama-mia-pizza' },
  { id: 'mm-4', name: 'Tiramisu', price: 7.99, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80', rating: 4.8, category: 'Desserts', restaurantId: 'mama-mia-pizza' },
  
  // Burger Spot items
  { id: 'bs-1', name: 'Classic Burger', price: 11.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', rating: 4.5, category: 'Burgers', restaurantId: 'burger-spot' },
  { id: 'bs-2', name: 'Cheese Burger', price: 13.99, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80', rating: 4.6, category: 'Burgers', restaurantId: 'burger-spot' },
  { id: 'bs-3', name: 'Fries', price: 4.99, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80', rating: 4.3, category: 'Popular', restaurantId: 'burger-spot' },
  { id: 'bs-4', name: 'Milkshake', price: 5.99, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80', rating: 4.7, category: 'Drinks', restaurantId: 'burger-spot' },
];

export function getRestaurantById(id: string): Restaurant | undefined {
  return restaurants.find((r) => r.id === id);
}

export function getMenuItemsByRestaurant(restaurantId: string): MenuItem[] {
  return menuItems.filter((item) => item.restaurantId === restaurantId);
}

export function getMenuCategories(restaurantId: string): string[] {
  const items = getMenuItemsByRestaurant(restaurantId);
  const categories = ['All Items', ...new Set(items.map((item) => item.category))];
  return categories;
}
