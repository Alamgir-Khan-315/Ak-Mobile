import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Star, Heart, Share2, ZoomIn, Check, Clock, Flame } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const PhoneDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('Titanium');
  const [selectedStorage, setSelectedStorage] = useState('256GB');
  const [isWishlisted, setIsWishlisted] = useState(false);

  const phoneData = {
    1: {
      id: 1,
      name: "iPhone 15 Pro Max",
      brand: "Apple",
      price: 1199,
      originalPrice: 1199,
      discount: 0,
      rating: 4.8,
      reviewCount: 1247,
      images: [
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1592899677977-9c10d5887ed8?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop"
      ],
      colors: ['Titanium', 'Natural Titanium', 'Blue Titanium', 'White Titanium'],
      storage: ['128GB', '256GB', '512GB', '1TB'],
      features: [
        "A17 Pro chip with 6-core GPU",
        "48MP Main camera with 2x Telephoto",
        "5x Telephoto camera",
        "Titanium design",
        "Action button",
        "USB-C connector",
        "5G capable",
        "Face ID"
      ],
      specs: {
        "Display": "6.7-inch Super Retina XDR OLED",
        "Resolution": "2796 x 1290 pixels",
        "Processor": "A17 Pro chip",
        "RAM": "8GB",
        "Storage": "128GB/256GB/512GB/1TB",
        "Camera": "48MP + 12MP + 12MP",
        "Front Camera": "12MP",
        "Battery": "4441mAh",
        "Charging": "20W wired, 15W MagSafe",
        "OS": "iOS 17"
      },
      description: "The iPhone 15 Pro Max represents the pinnacle of smartphone technology, featuring the most advanced A17 Pro chip, a revolutionary camera system, and a stunning titanium design that sets new standards for premium mobile devices."
    },
    2: {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      brand: "Samsung",
      price: 1299,
      originalPrice: 1299,
      discount: 0,
      rating: 4.7,
      reviewCount: 892,
      images: [
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1592899677977-9c10d5887ed8?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop"
      ],
      colors: ['Titanium Gray', 'Titanium Black', 'Titanium Violet', 'Titanium Yellow'],
      storage: ['256GB', '512GB', '1TB'],
      features: [
        "Snapdragon 8 Gen 3 processor",
        "200MP main camera",
        "S Pen integration",
        "Titanium frame",
        "AI-powered features",
        "5G connectivity",
        "Wireless charging",
        "IP68 water resistance"
      ],
      specs: {
        "Display": "6.8-inch Dynamic AMOLED 2X",
        "Resolution": "3088 x 1440 pixels",
        "Processor": "Snapdragon 8 Gen 3",
        "RAM": "12GB",
        "Storage": "256GB/512GB/1TB",
        "Camera": "200MP + 12MP + 50MP + 10MP",
        "Front Camera": "12MP",
        "Battery": "5000mAh",
        "Charging": "45W wired, 15W wireless",
        "OS": "Android 14, One UI 6.1"
      },
      description: "The Samsung Galaxy S24 Ultra is the ultimate Android flagship, combining cutting-edge AI technology with premium hardware, an integrated S Pen, and a revolutionary camera system that captures every moment in stunning detail."
    },
    3: {
      id: 3,
      name: "Google Pixel 8 Pro",
      brand: "Google",
      price: 999,
      originalPrice: 999,
      discount: 0,
      rating: 4.6,
      reviewCount: 567,
      images: [
        "https://images.unsplash.com/photo-1592899677977-9c10d5887ed8?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1592899677977-9c10d5887ed8?w=600&h=600&fit=crop"
      ],
      colors: ['Obsidian', 'Porcelain', 'Bay'],
      storage: ['128GB', '256GB', '512GB'],
      features: [
        "Google Tensor G3 chip",
        "50MP main camera",
        "AI-powered photography",
        "Magic Eraser",
        "Real-time translation",
        "5G connectivity",
        "Wireless charging",
        "IP68 water resistance"
      ],
      specs: {
        "Display": "6.7-inch LTPO OLED",
        "Resolution": "2992 x 1344 pixels",
        "Processor": "Google Tensor G3",
        "RAM": "12GB",
        "Storage": "128GB/256GB/512GB",
        "Camera": "50MP + 48MP + 48MP",
        "Front Camera": "10.5MP",
        "Battery": "4950mAh",
        "Charging": "30W wired, 23W wireless",
        "OS": "Android 14"
      },
      description: "The Google Pixel 8 Pro showcases the power of AI-first computing, delivering exceptional photography capabilities, seamless software integration, and innovative features that make everyday tasks more intelligent and intuitive."
    },
    4: {
      id: 4,
      name: "iPhone 14 Pro",
      brand: "Apple",
      price: 799,
      originalPrice: 999,
      discount: 20,
      rating: 4.7,
      reviewCount: 892,
      timeLeft: "2 days left",
      badge: "Limited Time",
      images: [
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1592899677977-9c10d5887ed8?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop"
      ],
      colors: ['Deep Purple', 'Gold', 'Silver', 'Space Black'],
      storage: ['128GB', '256GB', '512GB', '1TB'],
      features: [
        "A16 Bionic chip with 5-core GPU",
        "48MP Main camera with 2x Telephoto",
        "3x Telephoto camera",
        "Dynamic Island",
        "Action button",
        "USB-C connector",
        "5G capable",
        "Face ID"
      ],
      specs: {
        "Display": "6.1-inch Super Retina XDR OLED",
        "Resolution": "2556 x 1179 pixels",
        "Processor": "A16 Bionic chip",
        "RAM": "6GB",
        "Storage": "128GB/256GB/512GB/1TB",
        "Camera": "48MP + 12MP + 12MP",
        "Front Camera": "12MP",
        "Battery": "3200mAh",
        "Charging": "20W wired, 15W MagSafe",
        "OS": "iOS 16"
      },
      description: "The iPhone 14 Pro delivers exceptional performance with the A16 Bionic chip, a revolutionary 48MP camera system, and the innovative Dynamic Island that transforms how you interact with your iPhone."
    },
    5: {
      id: 5,
      name: "Samsung Galaxy S23 Ultra",
      brand: "Samsung",
      price: 899,
      originalPrice: 1199,
      discount: 25,
      rating: 4.6,
      reviewCount: 756,
      timeLeft: "1 day left",
      badge: "Flash Deal",
      images: [
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1592899677977-9c10d5887ed8?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop"
      ],
      colors: ['Phantom Black', 'Cream', 'Green', 'Lavender'],
      storage: ['256GB', '512GB', '1TB'],
      features: [
        "Snapdragon 8 Gen 2 processor",
        "200MP main camera",
        "S Pen integration",
        "Aluminum frame",
        "AI-powered features",
        "5G connectivity",
        "Wireless charging",
        "IP68 water resistance"
      ],
      specs: {
        "Display": "6.8-inch Dynamic AMOLED 2X",
        "Resolution": "3088 x 1440 pixels",
        "Processor": "Snapdragon 8 Gen 2",
        "RAM": "8GB/12GB",
        "Storage": "256GB/512GB/1TB",
        "Camera": "200MP + 12MP + 10MP + 10MP",
        "Front Camera": "12MP",
        "Battery": "5000mAh",
        "Charging": "45W wired, 15W wireless",
        "OS": "Android 13, One UI 5.1"
      },
      description: "The Samsung Galaxy S23 Ultra combines cutting-edge technology with premium design, featuring an advanced camera system, integrated S Pen, and powerful performance that exceeds expectations."
    },
    6: {
      id: 6,
      name: "OnePlus 11",
      brand: "OnePlus",
      price: 549,
      originalPrice: 699,
      discount: 21,
      rating: 4.5,
      reviewCount: 432,
      timeLeft: "3 days left",
      badge: "Hot Deal",
      images: [
        "https://images.unsplash.com/photo-1592899677977-9c10d5887ed8?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1592899677977-9c10d5887ed8?w=600&h=600&fit=crop"
      ],
      colors: ['Titan Black', 'Eternal Green', 'Volcanic Black'],
      storage: ['128GB', '256GB'],
      features: [
        "Snapdragon 8 Gen 2 processor",
        "50MP main camera",
        "100W SuperVOOC charging",
        "Hasselblad camera system",
        "5G connectivity",
        "Wireless charging",
        "IP68 water resistance"
      ],
      specs: {
        "Display": "6.7-inch LTPO3 AMOLED",
        "Resolution": "3216 x 1440 pixels",
        "Processor": "Snapdragon 8 Gen 2",
        "RAM": "8GB/16GB",
        "Storage": "128GB/256GB",
        "Camera": "50MP + 48MP + 32MP",
        "Front Camera": "16MP",
        "Battery": "5000mAh",
        "Charging": "100W wired, 50W wireless",
        "OS": "Android 13, OxygenOS 13"
      },
      description: "The OnePlus 11 delivers flagship performance at an unbeatable price, featuring lightning-fast charging, a professional camera system, and premium design that doesn't compromise on quality."
    },
    7: {
      id: 7,
      name: "Xiaomi 13 Pro",
      brand: "Xiaomi",
      price: 649,
      originalPrice: 899,
      discount: 28,
      rating: 4.4,
      reviewCount: 298,
      timeLeft: "5 days left",
      badge: "Special Offer",
      images: [
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1592899677977-9c10d5887ed8?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop"
      ],
      colors: ['Ceramic Black', 'Ceramic White', 'Ceramic Blue'],
      storage: ['128GB', '256GB', '512GB'],
      features: [
        "Snapdragon 8 Gen 2 processor",
        "50MP main camera",
        "Leica professional optics",
        "Ceramic body design",
        "5G connectivity",
        "Wireless charging",
        "IP68 water resistance"
      ],
      specs: {
        "Display": "6.73-inch LTPO AMOLED",
        "Resolution": "3200 x 1440 pixels",
        "Processor": "Snapdragon 8 Gen 2",
        "RAM": "8GB/12GB",
        "Storage": "128GB/256GB/512GB",
        "Camera": "50MP + 50MP + 50MP",
        "Front Camera": "32MP",
        "Battery": "4820mAh",
        "Charging": "120W wired, 50W wireless",
        "OS": "Android 13, MIUI 14"
      },
      description: "The Xiaomi 13 Pro combines Leica professional photography with cutting-edge technology, delivering exceptional image quality and performance in a stunning ceramic design."
    }
  };

  const phone = phoneData[id];

  if (!phone) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Phone not found
          </h1>
          <button
            onClick={() => navigate('/products')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    const phoneWithOptions = {
      ...phone,
      selectedColor,
      selectedStorage,
      finalPrice: phone.price
    };
    addToCart(phoneWithOptions);
  };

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
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          Back
        </motion.button>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {/* Gallery Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Main Image */}
            <div className="relative group">
              <img
                src={phone.images[selectedImage]}
                alt={phone.name}
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded-2xl flex items-center justify-center">
                <ZoomIn className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              {/* Discount Badge */}
              {phone.discount > 0 && (
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-full text-lg font-bold flex items-center gap-2">
                  <Flame className="h-5 w-5" />
                  -{phone.discount}% OFF
                </div>
              )}
              
              {/* Time Left Badge for Limited Deals */}
              {phone.timeLeft && (
                <div className="absolute top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {phone.timeLeft}
                </div>
              )}
              
              {/* Special Badge */}
              {phone.badge && (
                <div className="absolute bottom-4 left-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                  {phone.badge}
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4">
              {phone.images.map((image, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(index)}
                  className={`relative overflow-hidden rounded-lg border-2 transition-all ${
                    selectedImage === index
                      ? 'border-blue-500 scale-105'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${phone.name} view ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                  {selectedImage === index && (
                    <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
                      <Check className="h-5 w-5 text-blue-600" />
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
            
          </motion.div>

          {/* Product Details */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-blue-600 dark:text-blue-400 font-semibold">
                  {phone.brand}
                </span>
                {phone.discount > 0 && (
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 px-2 py-1 rounded-full text-sm font-semibold">
                    -{phone.discount}% OFF
                  </span>
                )}
              </div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
                {phone.name}
              </h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {phone.rating}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    ({phone.reviewCount} reviews)
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  ${phone.price}
                </span>
                {phone.originalPrice > phone.price && (
                  <span className="text-xl text-gray-500 dark:text-gray-400 line-through">
                    ${phone.originalPrice}
                  </span>
                )}
                {phone.discount > 0 && (
                  <span className="text-lg text-blue-600 dark:text-blue-400 font-semibold">
                    Save ${phone.originalPrice - phone.price}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              {phone.description}
            </p>

            {/* Color Selection */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Color: <span className="text-blue-600 dark:text-blue-400">{selectedColor}</span>
              </h3>
              <div className="flex gap-3">
                {phone.colors.map((color) => (
                  <motion.button
                    key={color}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg border-2 transition-all ${
                      selectedColor === color
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    {color}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Storage Selection */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Storage: <span className="text-blue-600 dark:text-blue-400">{selectedStorage}</span>
              </h3>
              <div className="flex gap-3">
                {phone.storage.map((storage) => (
                  <motion.button
                    key={storage}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedStorage(storage)}
                    className={`px-4 py-2 rounded-lg border-2 transition-all ${
                      selectedStorage === storage
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    {storage}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Key Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {phone.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className={`flex-1 py-4 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 transition-colors ${
                  phone.discount > 0
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white'
                    : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white'
                }`}
              >
                <ShoppingCart className="h-5 w-5" />
                Add to Cart - ${phone.price}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`px-6 py-4 rounded-lg border-2 font-semibold transition-colors ${
                  isWishlisted
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                    : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                }`}
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-4 rounded-lg border-2 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 font-semibold transition-colors"
              >
                <Share2 className="h-5 w-5" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Specifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-20"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Technical Specifications
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Object.entries(phone.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                  <span className="font-semibold text-gray-700 dark:text-gray-300">{key}</span>
                  <span className="text-gray-600 dark:text-gray-400">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PhoneDetail; 