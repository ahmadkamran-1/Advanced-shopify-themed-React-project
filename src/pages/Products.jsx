import { useState } from 'react';
import { useCart } from '../hooks/useCart';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { addToCart } = useCart();
  const [addedItem, setAddedItem] = useState(null);

  const products = [
    {
      id: 1,
      name: "Classic White T-Shirt",
      price: 29.99,
      originalPrice: 39.99,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
      category: "Apparel",
      badge: "Sale"
    },
    {
      id: 2,
      name: "Premium Wireless Headphones",
      price: 199.99,
      originalPrice: 249.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      category: "Electronics",
      badge: "Hot"
    },
    {
      id: 3,
      name: "Leather Travel Backpack",
      price: 89.99,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
      category: "Accessories",
      badge: null
    },
    {
      id: 4,
      name: "Running Sneakers Pro",
      price: 129.99,
      originalPrice: 159.99,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
      category: "Footwear",
      badge: "New"
    },
    {
      id: 5,
      name: "Smart Watch Series 5",
      price: 299.99,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      category: "Electronics",
      badge: null
    },
    {
      id: 6,
      name: "Designer Sunglasses",
      price: 149.99,
      originalPrice: 199.99,
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
      category: "Accessories",
      badge: "Sale"
    },
    {
      id: 7,
      name: "Denim Jacket Classic",
      price: 79.99,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
      category: "Apparel",
      badge: null
    },
    {
      id: 8,
      name: "Premium Coffee Maker",
      price: 159.99,
      originalPrice: 199.99,
      image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
      category: "Home",
      badge: "Hot"
    },
  ];

  const categories = ['All', 'Apparel', 'Electronics', 'Accessories', 'Footwear', 'Home'];

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Products</h1>
          <p className="text-gray-600 text-lg">Discover our carefully curated collection</p>
        </div>
      </div>

      {/* Filters */}
      <div className="border-b border-gray-200 sticky top-16 bg-white z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex gap-2 flex-wrap">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === category
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{filteredProducts.length} products</span>
              <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
                <option>Best Selling</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="group">
              <div className="relative mb-4 overflow-hidden rounded-lg bg-gray-100">
                <div className="aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                {product.badge && (
                  <span className={`absolute top-3 left-3 px-3 py-1 text-xs font-semibold text-white rounded-full ${
                    product.badge === 'Sale' ? 'bg-red-500' :
                    product.badge === 'New' ? 'bg-green-500' : 'bg-orange-500'
                  }`}>
                    {product.badge}
                  </span>
                )}
                <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{product.category}</p>
                <h3 className="font-medium text-gray-900 mb-2 text-sm">{product.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-gray-900">PKR {(product.price * 277).toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">PKR {(product.originalPrice * 277).toFixed(2)}</span>
                  )}
                </div>
                <button 
                  onClick={() => {
                    addToCart(product);
                    setAddedItem(product.id);
                    setTimeout(() => setAddedItem(null), 2000);
                  }}
                  className="mt-3 w-full bg-black text-white py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors opacity-0 group-hover:opacity-100"
                >
                  {addedItem === product.id ? '✓ Added' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
