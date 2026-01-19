import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../hooks/useCart";

export default function Home() {
  const { addToCart } = useCart();
  const [addedItem, setAddedItem] = useState(null);
  const products = [
    {
      id: 1,
      name: "Classic Cotton T-Shirt",
      price: 29.99,
      comparePrice: 39.99,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
      category: "Apparel",
    },
    {
      id: 2,
      name: "Wireless Headphones",
      price: 199.99,
      comparePrice: 249.99,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
      category: "Electronics",
    },
    {
      id: 3,
      name: "Leather Backpack",
      price: 89.99,
      comparePrice: 119.99,
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
      category: "Accessories",
    },
    {
      id: 4,
      name: "Running Sneakers",
      price: 129.99,
      comparePrice: 159.99,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
      category: "Footwear",
    },
  ];

  return (
    <div className="bg-white">
      {/* HERO (Shopify Style) */}
      <section className="relative">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=700&fit=crop"
          alt="Hero"
          className="w-full h-[70vh] object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="max-w-2xl text-white">
            <p className="uppercase tracking-widest text-sm mb-3">
              New Season
            </p>
            <h1 className="text-4xl md:text-6xl font-semibold mb-6">
              Elevate Everyday Style
            </h1>
            <p className="text-lg text-gray-200 mb-8">
              Premium quality essentials designed for modern living.
            </p>
            <Link
              to="/products"
              className="inline-block bg-white text-black px-10 py-3 font-medium hover:bg-gray-100 transition"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-12">
            Shop by Collection
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Apparel", "Electronics", "Accessories", "Footwear"].map(
              (category) => (
                <div
                  key={category}
                  className="group relative overflow-hidden cursor-pointer"
                >
                  <img
                    src={`https://source.unsplash.com/600x600/?${category}`}
                    alt={category}
                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/25"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-lg font-medium">{category}</h3>
                    <p className="text-sm underline">Shop now</p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-12">
            Featured Products
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white group border border-gray-200"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-4 text-center">
                  <p className="text-sm text-gray-500 mb-1">
                    {product.category}
                  </p>
                  <h3 className="font-medium mb-2">{product.name}</h3>

                  <div className="flex justify-center items-center gap-2 mb-4">
                    <span className="font-semibold">
                      PKR {(product.price * 277).toFixed(2)}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      PKR {(product.comparePrice * 277).toFixed(2)}
                    </span>
                  </div>

                  <button 
                    onClick={() => {
                      addToCart(product);
                      setAddedItem(product.id);
                      setTimeout(() => setAddedItem(null), 2000);
                    }}
                    className="w-full border border-black py-2 text-sm hover:bg-black hover:text-white transition"
                  >
                    {addedItem === product.id ? '✓ Added to cart' : 'Add to cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-20 px-4 text-center">
        <h2 className="text-3xl font-semibold mb-4">
          Subscribe to our emails
        </h2>
        <p className="text-gray-600 mb-8">
          Be the first to know about new collections and exclusive offers.
        </p>

        <div className="max-w-md mx-auto flex gap-2">
          <input
            type="email"
            placeholder="Email address"
            className="flex-1 border px-4 py-3"
          />
          <button className="bg-black text-white px-6">
            Subscribe
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-8 text-center text-sm text-gray-500">
        © 2026 RANA store. All rights reserved.
      </footer>
    </div>
  );
}
 