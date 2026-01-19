-- Create products table
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  category TEXT,
  stock_quantity INTEGER NOT NULL DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create cart_items table
CREATE TABLE public.cart_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security (public access for now, we'll add auth later)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;

-- Products are publicly viewable
CREATE POLICY "Products are publicly viewable"
ON public.products
FOR SELECT
USING (true);

-- Cart items are accessible by session
CREATE POLICY "Cart items are accessible by session"
ON public.cart_items
FOR ALL
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_products_updated_at
BEFORE UPDATE ON public.products
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample products
INSERT INTO public.products (name, description, price, image_url, category, stock_quantity, is_featured) VALUES
('Artisan Leather Bag', 'Handcrafted genuine leather tote bag with brass hardware. Perfect for everyday elegance.', 289.00, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600', 'Bags', 15, true),
('Minimalist Watch', 'Swiss movement timepiece with sapphire crystal and Italian leather strap.', 425.00, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600', 'Accessories', 8, true),
('Cashmere Sweater', 'Luxuriously soft 100% cashmere pullover in timeless heather grey.', 195.00, 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600', 'Clothing', 20, false),
('Ceramic Vase Set', 'Hand-thrown ceramic vases in organic shapes. Set of three.', 145.00, 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600', 'Home', 12, true),
('Linen Throw Blanket', 'Stonewashed Belgian linen throw in natural oat. 60" x 80".', 165.00, 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600', 'Home', 25, false),
('Silk Scarf', 'Hand-printed silk twill scarf with botanical motifs. 36" square.', 120.00, 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600', 'Accessories', 18, false),
('Handmade Candle', 'Soy wax candle with notes of cedar, sandalwood and amber. 60hr burn time.', 48.00, 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=600', 'Home', 50, false),
('Leather Wallet', 'Slim bifold wallet in full-grain vegetable-tanned leather.', 95.00, 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600', 'Accessories', 30, true);