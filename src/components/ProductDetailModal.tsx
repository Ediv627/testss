import { X, Minus, Plus, ShoppingBag, Check } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category: string | null;
}

interface ProductDetailModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}

export function ProductDetailModal({ product, open, onClose }: ProductDetailModalProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.image_url || '',
      });
    }
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setQuantity(1);
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="aspect-square md:aspect-auto bg-muted">
            <img
              src={product.image_url || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="p-8 flex flex-col">
            {product.category && (
              <span className="text-sm font-medium tracking-widest uppercase text-primary mb-2">
                {product.category}
              </span>
            )}
            
            <h2 className="font-heading text-3xl font-semibold text-foreground">
              {product.name}
            </h2>
            
            <p className="font-heading text-2xl font-medium text-foreground mt-2">
              ${product.price.toFixed(2)}
            </p>

            <p className="text-muted-foreground mt-6 flex-1">
              {product.description || 'A beautifully crafted piece designed with attention to detail and quality materials.'}
            </p>

            {/* Quantity Selector */}
            <div className="mt-8 space-y-4">
              <label className="text-sm font-medium text-foreground">Quantity</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-r-none"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-l-none"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Add to Cart */}
            <Button
              size="lg"
              className="w-full mt-6 gap-2"
              onClick={handleAddToCart}
              disabled={added}
            >
              {added ? (
                <>
                  <Check className="h-5 w-5" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag className="h-5 w-5" />
                  Add to Cart — ${(product.price * quantity).toFixed(2)}
                </>
              )}
            </Button>

            {/* Features */}
            <div className="mt-8 pt-6 border-t border-border space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-primary" />
                Free shipping on orders over $100
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-primary" />
                30-day return policy
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-primary" />
                Handcrafted with care
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
