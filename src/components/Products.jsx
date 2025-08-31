import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, ShoppingCart, Star, Clock, Flame } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const Products = () => {
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [showDiscountedOnly, setShowDiscountedOnly] = useState(false);

  const allPhones = [
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      brand: "Apple",
      price: 1199,
      originalPrice: 1199,
      discount: 0,
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
      rating: 4.8,
      features: ["A17 Pro Chip", "48MP Camera", "Titanium Design", "5G", "256GB Storage"]
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      brand: "Samsung",
      price: 1299,
      originalPrice: 1299,
      discount: 0,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
      rating: 4.7,
      features: ["Snapdragon 8 Gen 3", "200MP Camera", "S Pen", "5G", "512GB Storage"]
    },
    {
      id: 3,
      name: "Google Pixel 8 Pro",
      brand: "Google",
      price: 999,
      originalPrice: 999,
      discount: 0,
      image: "https://images.unsplash.com/photo-1592899677977-9c10d5887ed8?w=400&h=400&fit=crop",
      rating: 4.6,
      features: ["Google Tensor G3", "50MP Camera", "AI Features", "5G", "128GB Storage"]
    },
    {
      id: 4,
      name: "iPhone 14 Pro",
      brand: "Apple",
      price: 799,
      originalPrice: 999,
      discount: 20,
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
      rating: 4.7,
      features: ["A16 Bionic Chip", "48MP Camera", "Dynamic Island", "5G", "256GB Storage"],
      timeLeft: "2 days left",
      badge: "Limited Time"
    },
    {
      id: 5,
      name: "Samsung Galaxy S23 Ultra",
      brand: "Samsung",
      price: 899,
      originalPrice: 1199,
      discount: 25,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
      rating: 4.6,
      features: ["Snapdragon 8 Gen 2", "200MP Camera", "S Pen", "5G", "512GB Storage"],
      timeLeft: "1 day left",
      badge: "Flash Deal"
    },
    {
      id: 6,
      name: "OnePlus 11",
      brand: "OnePlus",
      price: 549,
      originalPrice: 699,
      discount: 21,
      image: "https://images.unsplash.com/photo-1592899677977-9c10d5887ed8?w=400&h=400&fit=crop",
      rating: 4.5,
      features: ["Snapdragon 8 Gen 2", "50MP Camera", "100W Charging", "5G", "256GB Storage"],
      timeLeft: "3 days left",
      badge: "Hot Deal"
    },
    {
      id: 7,
      name: "Xiaomi 13 Pro",
      brand: "Xiaomi",
      price: 649,
      originalPrice: 899,
      discount: 28,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
      rating: 4.4,
      features: ["Snapdragon 8 Gen 2", "50MP Camera", "Leica Optics", "5G", "512GB Storage"],
      timeLeft: "5 days left",
      badge: "Special Offer"
    },
    {
      id: 8,
      name: "OnePlus 12",
      brand: "OnePlus",
      price: 799,
      originalPrice: 799,
      discount: 0,
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
      rating: 4.5,
      features: ["Snapdragon 8 Gen 3", "50MP Camera", "Fast Charging", "5G", "256GB Storage"]
    },
    {
      id: 9,
      name: "Nothing Phone 2",
      brand: "Nothing",
      price: 599,
      originalPrice: 599,
      discount: 0,
      image: "https://images.unsplash.com/photo-1592899677977-9c10d5887ed8?w=400&h=400&fit=crop",
      rating: 4.3,
      features: ["Snapdragon 8+ Gen 1", "50MP Camera", "Glyph Interface", "5G", "128GB Storage"]
    }
  ];

  const brands = ['all', ...new Set(allPhones.map(phone => phone.brand))];

  const filteredPhones = allPhones
    .filter(phone => {
      const matchesSearch = phone.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = selectedBrand === 'all' || phone.brand === selectedBrand;
      const matchesDiscount = !showDiscountedOnly || phone.discount > 0;
      return matchesSearch && matchesBrand && matchesDiscount;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'discount':
          return b.discount - a.discount;
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            All Smartphones
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Browse our complete collection of premium smartphones
          </p>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search phones..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Brand Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {brands.map(brand => (
                  <option key={brand} value={brand}>
                    {brand === 'all' ? 'All Brands' : brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Discount Filter */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="discountedOnly"
                checked={showDiscountedOnly}
                onChange={(e) => setShowDiscountedOnly(e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
              />
              <label htmlFor="discountedOnly" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Discounted Only
              </label>
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Sort by Rating</option>
              <option value="discount">Sort by Discount</option>
            </select>
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredPhones.map((phone) => (
            <motion.div
              key={phone.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer ${
                phone.discount > 0 ? 'border-2 border-blue-200 dark:border-blue-800' : ''
              }`}
            >
              <Link to={`/phone/${phone.id}`} className="block">
                <div className="relative">
                  <img
                    src={phone.image}
                    alt={phone.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-semibold">{phone.rating}</span>
                  </div>
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {phone.brand}
                  </div>
                  
                  {/* Discount Badge */}
                  {phone.discount > 0 && (
                    <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                      <Flame className="h-3 w-3" />
                      -{phone.discount}%
                    </div>
                  )}
                  
                  {/* Time Left Badge for Limited Deals */}
                  {phone.timeLeft && (
                    <div className="absolute bottom-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {phone.timeLeft}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {phone.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {phone.features.slice(0, 3).map((feature, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                        ${phone.price}
                      </span>
                      {phone.originalPrice > phone.price && (
                        <span className="text-lg text-gray-500 dark:text-gray-400 line-through">
                          ${phone.originalPrice}
                        </span>
                      )}
                    </div>
                    <span className="text-blue-600 dark:text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">
                      View Details →
                    </span>
                  </div>
                </div>
              </Link>
              <div className="px-6 pb-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    addToCart(phone);
                  }}
                  className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors ${
                    phone.discount > 0
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white'
                      : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white'
                  }`}
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredPhones.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-xl text-gray-600 dark:text-gray-400">
              No phones found matching your criteria.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Products; 