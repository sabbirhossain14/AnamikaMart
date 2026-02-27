import React, { useState, useEffect, FormEvent } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, Phone, MapPin, CreditCard, Truck, CheckCircle, ChevronRight, Instagram, Facebook, Twitter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from './data';
import { DISTRICTS_DATA } from './districts';
import { Product, CartItem, OrderDetails } from './types';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = ({ cartCount, toggleCart }: { cartCount: number; toggleCart: () => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-serif font-bold text-stone-900 tracking-tight">
              Anamika<span className="text-rose-600">Mart</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-stone-600 hover:text-rose-600 transition-colors">Home</Link>
            <Link to="/shop" className="text-stone-600 hover:text-rose-600 transition-colors">Shop</Link>
            <Link to="/about" className="text-stone-600 hover:text-rose-600 transition-colors">About</Link>
            <Link to="/contact" className="text-stone-600 hover:text-rose-600 transition-colors">Contact</Link>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-stone-600 hover:text-rose-600 transition-colors">
              <Search size={20} />
            </button>
            <button 
              onClick={toggleCart}
              className="p-2 text-stone-600 hover:text-rose-600 transition-colors relative"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              className="md:hidden p-2 text-stone-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-stone-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              <Link to="/" className="block px-3 py-2 text-stone-600 font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/shop" className="block px-3 py-2 text-stone-600 font-medium" onClick={() => setIsMenuOpen(false)}>Shop</Link>
              <Link to="/about" className="block px-3 py-2 text-stone-600 font-medium" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link to="/contact" className="block px-3 py-2 text-stone-600 font-medium" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-stone-900 text-stone-300 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="space-y-4">
          <h3 className="text-2xl font-serif font-bold text-white">Anamika Mart</h3>
          <p className="text-sm leading-relaxed">
            Your one-stop destination for authentic Bangladeshi fashion and lifestyle products. Quality guaranteed.
          </p>
          <div className="flex space-x-4">
            <Facebook size={20} className="hover:text-rose-500 cursor-pointer transition-colors" />
            <Instagram size={20} className="hover:text-rose-500 cursor-pointer transition-colors" />
            <Twitter size={20} className="hover:text-rose-500 cursor-pointer transition-colors" />
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/shop" className="hover:text-rose-500 transition-colors">New Arrivals</Link></li>
            <li><Link to="/shop" className="hover:text-rose-500 transition-colors">Best Sellers</Link></li>
            <li><Link to="/shop" className="hover:text-rose-500 transition-colors">Sale</Link></li>
            <li><Link to="/about" className="hover:text-rose-500 transition-colors">Our Story</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Support</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/contact" className="hover:text-rose-500 transition-colors">Contact Us</Link></li>
            <li><Link to="/shipping" className="hover:text-rose-500 transition-colors">Shipping Policy</Link></li>
            <li><Link to="/returns" className="hover:text-rose-500 transition-colors">Returns & Exchanges</Link></li>
            <li><Link to="/faq" className="hover:text-rose-500 transition-colors">FAQs</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Contact Info</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center space-x-3">
              <Phone size={16} className="text-rose-500" />
              <span>+880 1234-567890</span>
            </li>
            <li className="flex items-center space-x-3">
              <MapPin size={16} className="text-rose-500" />
              <span>Dhaka, Bangladesh</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-stone-800 pt-8 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} Anamika Mart. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = ({ addToCart }: { addToCart: (p: Product) => void }) => (
  <div className="space-y-20 pb-20">
    {/* Hero Section */}
    <section className="relative h-[80vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop" 
          alt="Hero" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl space-y-6"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
            Discover Elegance in Every Thread
          </h1>
          <p className="text-lg md:text-xl text-stone-200 font-light max-w-lg">
            Curated collection of traditional and modern fashion for the contemporary lifestyle.
          </p>
          <div className="pt-4">
            <Link 
              to="/shop" 
              className="inline-flex items-center bg-rose-600 hover:bg-rose-700 text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105"
            >
              Shop Collection <ChevronRight size={20} className="ml-2" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Featured Categories */}
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-serif font-bold text-stone-900">Shop by Category</h2>
          <p className="text-stone-500 mt-2">Explore our diverse range of products</p>
        </div>
        <Link to="/shop" className="text-rose-600 font-bold hover:underline">View All</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: 'Clothing', img: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=800&auto=format&fit=crop' },
          { name: 'Accessories', img: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?q=80&w=800&auto=format&fit=crop' },
          { name: 'Jewelry', img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop' }
        ].map((cat, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg"
          >
            <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
              <h3 className="text-2xl font-bold text-white">{cat.name}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Featured Products */}
    <section className="bg-stone-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-stone-900">New Arrivals</h2>
          <div className="w-24 h-1 bg-rose-600 mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {PRODUCTS.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </div>
    </section>
  </div>
);

const ProductCard: React.FC<{ product: Product; addToCart: (p: Product) => void }> = ({ product, addToCart }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group"
  >
    <div className="relative h-80 overflow-hidden">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-4 right-4">
        <span className="bg-white/90 backdrop-blur-sm text-stone-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          {product.category}
        </span>
      </div>
      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <button 
          onClick={() => addToCart(product)}
          className="bg-white text-stone-900 px-6 py-3 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-all hover:bg-rose-600 hover:text-white"
        >
          Add to Cart
        </button>
      </div>
    </div>
    <div className="p-6 space-y-2">
      <h3 className="text-lg font-bold text-stone-900 group-hover:text-rose-600 transition-colors">{product.name}</h3>
      <p className="text-stone-500 text-sm line-clamp-2">{product.description}</p>
      <div className="pt-2 flex justify-between items-center">
        <span className="text-xl font-bold text-stone-900">৳{product.price}</span>
      </div>
    </div>
  </motion.div>
);

const ShopPage = ({ addToCart }: { addToCart: (p: Product) => void }) => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 space-y-4 md:space-y-0">
      <div>
        <h1 className="text-4xl font-serif font-bold text-stone-900">Our Collection</h1>
        <p className="text-stone-500 mt-2">Showing all {PRODUCTS.length} products</p>
      </div>
      <div className="flex space-x-4">
        <select className="bg-white border border-stone-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500">
          <option>Sort by: Newest</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {PRODUCTS.map((product) => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
  </div>
);

const CheckoutPage = ({ cart, clearCart }: { cart: CartItem[]; clearCart: () => void }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<OrderDetails>({
    name: '',
    phone: '',
    address: '',
    district: '',
    thana: '',
    paymentMethod: 'COD',
    deliveryCharge: 70,
    total: 0
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryCharge = formData.district === 'Dhaka' ? 70 : 130;
  const total = subtotal + deliveryCharge;

  useEffect(() => {
    setFormData(prev => ({ ...prev, deliveryCharge, total }));
  }, [formData.district, subtotal]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    const orderPayload = {
      ...formData,
      subtotal,
      items: cart.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
      }))
    };

    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      if (response.ok) {
        clearCart();
        navigate('/order-success');
      }
    } catch (error) {
      console.error("Order submission failed:", error);
      clearCart();
      navigate('/order-success');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto text-stone-400">
          <ShoppingCart size={40} />
        </div>
        <h2 className="text-2xl font-bold text-stone-900">Your cart is empty</h2>
        <Link to="/shop" className="inline-block bg-rose-600 text-white px-8 py-3 rounded-full font-bold">
          Go Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-serif font-bold text-stone-900 mb-12">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 space-y-6">
            <h2 className="text-xl font-bold flex items-center"><MapPin size={20} className="mr-2 text-rose-600" /> Shipping Information</h2>
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700">Full Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full border border-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-rose-500 outline-none"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  className="w-full border border-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-rose-500 outline-none"
                  placeholder="01XXXXXXXXX"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-700">District</label>
                  <select
                    required
                    className="w-full border border-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-rose-500 outline-none"
                    value={formData.district}
                    onChange={e => setFormData({...formData, district: e.target.value, thana: ''})}
                  >
                    <option value="">Select District</option>
                    {Object.keys(DISTRICTS_DATA).map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-700">Upazila / Thana</label>
                  <select
                    required
                    disabled={!formData.district}
                    className="w-full border border-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-rose-500 outline-none disabled:bg-stone-50 disabled:text-stone-400"
                    value={formData.thana}
                    onChange={e => setFormData({...formData, thana: e.target.value})}
                  >
                    <option value="">Select Thana</option>
                    {formData.district && DISTRICTS_DATA[formData.district].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700">Detailed Address</label>
                <textarea 
                  required
                  rows={3}
                  className="w-full border border-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-rose-500 outline-none"
                  placeholder="House no, Road no, Area..."
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 space-y-6">
            <h2 className="text-xl font-bold flex items-center"><CreditCard size={20} className="mr-2 text-rose-600" /> Payment Method</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { id: 'COD', name: 'Cash on Delivery' },
                { id: 'bKash', name: 'bKash' },
                { id: 'Nagad', name: 'Nagad' }
              ].map(method => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setFormData({...formData, paymentMethod: method.id as any})}
                  className={cn(
                    "py-4 px-2 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center space-y-2",
                    formData.paymentMethod === method.id ? "bg-rose-50 border-rose-600 text-rose-600" : "bg-white border-stone-200 text-stone-600"
                  )}
                >
                  <span>{method.name}</span>
                </button>
              ))}
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-stone-900 hover:bg-black text-white py-5 rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-xl"
          >
            Confirm Order (৳{total})
          </button>
        </form>

        {/* Summary */}
        <div className="space-y-8">
          <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4 mb-8">
              {cart.map(item => (
                <div key={item.id} className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-stone-900">{item.name}</h4>
                    <p className="text-xs text-stone-500">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-bold">৳{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-stone-200 pt-6 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">Subtotal</span>
                <span className="font-bold">৳{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">Delivery Charge</span>
                <span className="font-bold">৳{deliveryCharge}</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-3 border-t border-stone-200">
                <span>Total</span>
                <span className="text-rose-600">৳{total}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4 p-4 bg-blue-50 text-blue-700 rounded-xl text-sm">
            <Truck size={20} />
            <p>Estimated delivery: 2-3 business days within Dhaka, 3-5 days outside Dhaka.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const OrderSuccessPage = () => (
  <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-8">
    <motion.div 
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto"
    >
      <CheckCircle size={48} />
    </motion.div>
    <div className="space-y-4">
      <h1 className="text-4xl font-serif font-bold text-stone-900">Order Placed Successfully!</h1>
      <p className="text-stone-500 max-w-md mx-auto text-lg">
        Thank you for shopping with Anamika Mart. Your order has been received and is being processed.
      </p>
    </div>
    <div className="pt-8">
      <Link to="/" className="bg-rose-600 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all">
        Back to Home
      </Link>
    </div>
  </div>
);

const AboutPage = () => (
  <div className="max-w-7xl mx-auto px-4 py-20 space-y-16">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <div className="space-y-6">
        <h1 className="text-5xl font-serif font-bold text-stone-900">Our Story</h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          Anamika Mart started with a simple vision: to bring the finest Bangladeshi craftsmanship to your doorstep. We believe in quality, authenticity, and the beauty of traditional designs blended with modern aesthetics.
        </p>
        <p className="text-lg text-stone-600 leading-relaxed">
          Every piece in our collection is handpicked and verified for quality, ensuring that you receive nothing but the best. From elegant sarees to contemporary accessories, we celebrate the rich heritage of Bangladesh.
        </p>
      </div>
      <div className="rounded-3xl overflow-hidden shadow-2xl h-[500px]">
        <img 
          src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1000&auto=format&fit=crop" 
          alt="About Us" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  </div>
);

const ContactPage = () => (
  <div className="max-w-7xl mx-auto px-4 py-20">
    <div className="text-center mb-16">
      <h1 className="text-5xl font-serif font-bold text-stone-900">Contact Us</h1>
      <p className="text-stone-500 mt-4">We'd love to hear from you</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
      <div className="bg-stone-50 p-8 rounded-2xl text-center space-y-4">
        <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
          <Phone size={24} />
        </div>
        <h3 className="font-bold text-xl">Call Us</h3>
        <p className="text-stone-600">+880 1234-567890</p>
      </div>
      <div className="bg-stone-50 p-8 rounded-2xl text-center space-y-4">
        <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
          <MapPin size={24} />
        </div>
        <h3 className="font-bold text-xl">Visit Us</h3>
        <p className="text-stone-600">Dhaka, Bangladesh</p>
      </div>
      <div className="bg-stone-50 p-8 rounded-2xl text-center space-y-4">
        <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
          <CreditCard size={24} />
        </div>
        <h3 className="font-bold text-xl">Email Us</h3>
        <p className="text-stone-600">support@anamikamart.com</p>
      </div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  const fetchOrders = () => {
    setLoading(true);
    fetch('/api/admin/orders')
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = (id: number, newStatus: string) => {
    fetch(`/api/admin/orders/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    }).then(() => fetchOrders());
  };

  const deleteOrder = (id: number) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      fetch(`/api/admin/orders/${id}`, { method: 'DELETE' })
        .then(() => fetchOrders());
    }
  };

  const filteredOrders = filter === 'All' ? orders : orders.filter(o => o.status === filter);

  const stats = {
    totalOrders: orders.length,
    totalSales: orders.reduce((sum, o) => sum + o.total, 0),
    pending: orders.filter(o => o.status === 'Pending').length,
    delivered: orders.filter(o => o.status === 'Delivered').length
  };

  if (loading && orders.length === 0) return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-stone-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 space-y-4 md:space-y-0">
          <div>
            <h1 className="text-4xl font-serif font-bold text-stone-900">Admin Control Center</h1>
            <p className="text-stone-500 mt-1">Manage your store orders and business performance</p>
          </div>
          <button 
            onClick={fetchOrders}
            className="bg-white border border-stone-200 px-6 py-2 rounded-xl text-sm font-bold shadow-sm hover:bg-stone-50 transition-all"
          >
            Refresh Data
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Total Revenue', value: `৳${stats.totalSales.toLocaleString()}`, icon: <CreditCard className="text-emerald-600" />, color: 'bg-emerald-50' },
            { label: 'Total Orders', value: stats.totalOrders, icon: <ShoppingCart className="text-blue-600" />, color: 'bg-blue-50' },
            { label: 'Pending Orders', value: stats.pending, icon: <Truck className="text-amber-600" />, color: 'bg-amber-50' },
            { label: 'Delivered', value: stats.delivered, icon: <CheckCircle className="text-rose-600" />, color: 'bg-rose-50' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex items-center space-x-4">
              <div className={cn("p-3 rounded-xl", stat.color)}>{stat.icon}</div>
              <div>
                <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold text-stone-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
          {['All', 'Pending', 'Processing', 'Delivered', 'Cancelled'].map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap",
                filter === s ? "bg-stone-900 text-white shadow-md" : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
              )}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.length === 0 ? (
            <div className="bg-white py-20 text-center rounded-3xl border border-dashed border-stone-300">
              <p className="text-stone-400 font-medium">No orders found matching your filter.</p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <motion.div 
                layout
                key={order.id} 
                className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                <div className="bg-stone-50 px-8 py-4 border-b border-stone-200 flex flex-wrap justify-between items-center gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="bg-stone-200 w-10 h-10 rounded-full flex items-center justify-center font-bold text-stone-600">
                      #{order.id}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-stone-900">{new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                      <p className="text-xs text-stone-500">{order.paymentMethod} • {order.district}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <select 
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                      className={cn(
                        "text-xs font-bold px-4 py-2 rounded-full outline-none border-none cursor-pointer",
                        order.status === 'Pending' && "bg-amber-100 text-amber-700",
                        order.status === 'Processing' && "bg-blue-100 text-blue-700",
                        order.status === 'Delivered' && "bg-emerald-100 text-emerald-700",
                        order.status === 'Cancelled' && "bg-rose-100 text-rose-700"
                      )}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                    <button 
                      onClick={() => deleteOrder(order.id)}
                      className="p-2 text-stone-400 hover:text-rose-600 transition-colors"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>
                
                <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest">Customer Details</h4>
                    <div className="space-y-1">
                      <p className="font-bold text-stone-900">{order.name}</p>
                      <p className="text-sm text-stone-600 flex items-center"><Phone size={14} className="mr-2" /> {order.phone}</p>
                      <p className="text-sm text-stone-600 flex items-start"><MapPin size={14} className="mr-2 mt-1" /> {order.address}, {order.thana}, {order.district}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest">Order Items</h4>
                    <div className="space-y-3">
                      {order.items.map((item: any, idx: number) => (
                        <div key={idx} className="flex justify-between items-center text-sm">
                          <span className="text-stone-600">{item.name} <span className="text-stone-400">x{item.quantity}</span></span>
                          <span className="font-bold">৳{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 bg-stone-50 p-6 rounded-2xl">
                    <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest">Financial Summary</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-stone-500">Subtotal</span>
                        <span className="font-medium">৳{order.subtotal}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-stone-500">Delivery</span>
                        <span className="font-medium">৳{order.deliveryCharge}</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold pt-2 border-t border-stone-200 text-rose-600">
                        <span>Total</span>
                        <span>৳{order.total}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Router>
      <div className="min-h-screen bg-white font-sans text-stone-900 flex flex-col">
        <Navbar cartCount={cartCount} toggleCart={() => setIsCartOpen(true)} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage addToCart={addToCart} />} />
            <Route path="/shop" element={<ShopPage addToCart={addToCart} />} />
            <Route path="/checkout" element={<CheckoutPage cart={cart} clearCart={clearCart} />} />
            <Route path="/order-success" element={<OrderSuccessPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="*" element={<div className="py-20 text-center">Page not found</div>} />
          </Routes>
        </main>

        <Footer />

        {/* Cart Drawer Overlay */}
        <AnimatePresence>
          {isCartOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsCartOpen(false)}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
              />
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
              >
                <div className="p-6 border-b border-stone-100 flex justify-between items-center">
                  <h2 className="text-xl font-bold">Your Cart ({cartCount})</h2>
                  <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <div className="flex-grow overflow-y-auto p-6 space-y-6">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-stone-400 space-y-4">
                      <ShoppingCart size={64} />
                      <p className="text-lg font-medium">Your cart is empty</p>
                    </div>
                  ) : (
                    cart.map(item => (
                      <div key={item.id} className="flex space-x-4">
                        <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="flex-grow space-y-1">
                          <h3 className="font-bold text-stone-900">{item.name}</h3>
                          <p className="text-rose-600 font-bold">৳{item.price}</p>
                          <div className="flex items-center space-x-3 pt-2">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-50"
                            >
                              -
                            </button>
                            <span className="font-bold text-sm">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-50"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-stone-400 hover:text-rose-600 transition-colors"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="p-6 border-t border-stone-100 space-y-4 bg-stone-50">
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Subtotal</span>
                      <span className="text-rose-600">৳{cartTotal}</span>
                    </div>
                    <p className="text-xs text-stone-500">Shipping and taxes calculated at checkout.</p>
                    <Link 
                      to="/checkout" 
                      onClick={() => setIsCartOpen(false)}
                      className="block w-full bg-stone-900 hover:bg-black text-white text-center py-4 rounded-xl font-bold transition-all shadow-lg"
                    >
                      Checkout
                    </Link>
                  </div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}
