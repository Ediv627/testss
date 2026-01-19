export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-heading text-3xl font-semibold mb-4">Atelier</h3>
            <p className="text-background/70 max-w-sm">
              Curated collections of artisan-crafted pieces for the mindful home. 
              Each item is selected for its quality, beauty, and timeless design.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading text-lg font-medium mb-4">Shop</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">All Products</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">New Arrivals</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">Best Sellers</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">Sale</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-medium mb-4">Support</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">Shipping</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">Returns</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © 2024 Atelier. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-background/50 hover:text-background text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-background/50 hover:text-background text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
