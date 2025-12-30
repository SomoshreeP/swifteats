import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Banknote, Lock } from 'lucide-react';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, getSubtotal, getDeliveryFee, getTotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = getSubtotal();
  const deliveryFee = getDeliveryFee();
  const total = getTotal();

  const restaurantName = items[0]?.restaurantName || 'Restaurant';

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    clearCart();
    toast.success('Order placed successfully! 🎉');
    navigate('/');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center animate-fade-in">
            <div className="text-6xl mb-4">🛒</div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h1>
            <p className="text-muted-foreground mb-6">Add some items before checkout</p>
            <Link to="/">
              <Button className="btn-primary-glow">Browse Restaurants</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="container py-6 max-w-4xl">
          {/* Back Button */}
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Cart</span>
          </Link>

          <h1 className="text-3xl font-bold text-primary text-center mb-8">Checkout</h1>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Left Column - Forms */}
            <div className="lg:col-span-3 space-y-8">
              {/* Delivery Info */}
              <div className="bg-card rounded-2xl p-6 card-shadow space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-foreground">Delivery Info</h2>
                </div>
                
                <div>
                  <Label className="text-sm font-medium">Delivery Address</Label>
                  <p className="text-muted-foreground mt-1">1234 Oak Street, Apt. 2B, Springfield, IL 62701</p>
                  <button className="text-primary text-sm font-medium mt-1 hover:underline">
                    Change Address
                  </button>
                </div>

                <div>
                  <Label htmlFor="instructions" className="text-sm font-medium">Delivery Instructions</Label>
                  <Textarea
                    id="instructions"
                    placeholder="Add delivery instructions (optional)"
                    className="mt-2 resize-none"
                    rows={3}
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-card rounded-2xl p-6 card-shadow space-y-4">
                <h2 className="text-xl font-bold text-foreground">Payment Method</h2>
                
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                  <div className="flex items-center space-x-3 p-4 rounded-xl border border-border hover:border-primary/50 transition-colors cursor-pointer">
                    <RadioGroupItem value="saved" id="saved" />
                    <Label htmlFor="saved" className="flex items-center gap-3 cursor-pointer flex-1">
                      <CreditCard className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Card on File</p>
                        <p className="text-sm text-muted-foreground">Visa ending in 4567</p>
                      </div>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3 p-4 rounded-xl border border-border hover:border-primary/50 transition-colors cursor-pointer">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex items-center gap-3 cursor-pointer flex-1">
                      <CreditCard className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">Pay with Card</span>
                    </Label>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="ml-8 p-4 bg-secondary/50 rounded-xl space-y-4 animate-fade-in">
                      <div>
                        <Label htmlFor="cardNumber" className="text-sm">Card Number</Label>
                        <Input id="cardNumber" placeholder="XXXX XXXX XXXX XXXX" className="mt-1" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiry" className="text-sm">Expiration Date</Label>
                          <Input id="expiry" placeholder="MM/YY" className="mt-1" />
                        </div>
                        <div>
                          <Label htmlFor="cvv" className="text-sm">CVV</Label>
                          <Input id="cvv" placeholder="123" className="mt-1" />
                        </div>
                      </div>
                      <button className="text-primary text-sm font-medium hover:underline">
                        Add New Card
                      </button>
                    </div>
                  )}

                  <div className="flex items-center space-x-3 p-4 rounded-xl border border-border hover:border-primary/50 transition-colors cursor-pointer">
                    <RadioGroupItem value="cash" id="cash" />
                    <Label htmlFor="cash" className="flex items-center gap-3 cursor-pointer flex-1">
                      <Banknote className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">Pay on Delivery</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Place Order */}
              <div className="space-y-3">
                <Button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="w-full h-14 text-lg font-semibold btn-primary-glow"
                >
                  <Lock className="h-5 w-5 mr-2" />
                  {isProcessing ? 'Processing...' : 'Place Order'}
                </Button>
                <Link to="/cart">
                  <Button variant="secondary" className="w-full h-12">
                    Cancel Order
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl p-6 card-shadow sticky top-24 space-y-4">
                <h2 className="text-xl font-bold text-foreground">My Order</h2>
                
                <div className="flex items-center gap-3 pb-4 border-b border-border">
                  <div className="h-12 w-12 rounded-lg overflow-hidden">
                    <img
                      src={items[0]?.image || ''}
                      alt={restaurantName}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="font-semibold text-foreground">{restaurantName}</span>
                </div>

                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.name} x{item.quantity}
                      </span>
                      <span className="text-foreground">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery Fee</span>
                    <span className="text-foreground">${deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                    <span className="text-primary">Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>

                <Link to="/cart">
                  <Button variant="outline" className="w-full text-primary border-primary hover:bg-primary/10">
                    Edit Order
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
