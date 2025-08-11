import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Package, Search, Star, ShoppingCart, Heart,
  ArrowLeft, ArrowRight, Shield,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../../components/landing/Navbar';

const Stock = () => {
  const { partnerId } = useParams();
  const containerRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Mock data
  const partner = {
    id: partnerId,
    name: "MediPharm Ghana",
    logo: "https://img.icons8.com/color/96/000000/pharmacy.png",
    rating: 4.8,
    reviews: 156,
    location: "Accra, Ghana",
    deliveryTime: "24-48 hours"
  };

  const products = [
    {
      id: 1,
      name: "Paracetamol 500mg",
      genericName: "Acetaminophen",
      category: "pain-relief",
      manufacturer: "GlaxoSmithKline",
      strength: "500mg",
      form: "Tablet",
      packSize: "100 tablets",
      price: 45.00,
      bulkPrice: 40.00,
      minBulkQuantity: 10,
      stock: 1500,
      image: "https://img.icons8.com/color/96/000000/pills.png",
      description: "Effective pain relief and fever reduction medication.",
      rating: 4.7,
      reviews: 89,
      featured: true,
      fdaApproved: true
    },
    {
      id: 2,
      name: "Amoxicillin 250mg",
      genericName: "Amoxicillin",
      category: "antibiotics",
      manufacturer: "Pfizer",
      strength: "250mg",
      form: "Capsule",
      packSize: "50 capsules",
      price: 120.00,
      bulkPrice: 100.00,
      minBulkQuantity: 5,
      stock: 800,
      image: "https://img.icons8.com/color/96/000000/antibiotic.png",
      description: "Broad-spectrum antibiotic for bacterial infections.",
      rating: 4.5,
      reviews: 67,
      featured: false,
      fdaApproved: true
    },
    {
      id: 3,
      name: "Ibuprofen 400mg",
      genericName: "Ibuprofen",
      category: "pain-relief",
      manufacturer: "Bayer",
      strength: "400mg",
      form: "Tablet",
      packSize: "60 tablets",
      price: 35.00,
      bulkPrice: 30.00,
      minBulkQuantity: 15,
      stock: 1200,
      image: "https://img.icons8.com/color/96/000000/medicine.png",
      description: "Anti-inflammatory pain reliever for various conditions.",
      rating: 4.6,
      reviews: 124,
      featured: false,
      fdaApproved: true
    },
    {
      id: 4,
      name: "Omeprazole 20mg",
      genericName: "Omeprazole",
      category: "gastrointestinal",
      manufacturer: "AstraZeneca",
      strength: "20mg",
      form: "Capsule",
      packSize: "30 capsules",
      price: 85.00,
      bulkPrice: 75.00,
      minBulkQuantity: 8,
      stock: 650,
      image: "https://img.icons8.com/color/96/000000/capsule.png",
      description: "Proton pump inhibitor for acid reflux treatment.",
      rating: 4.8,
      reviews: 92,
      featured: true,
      fdaApproved: true
    },
    {
      id: 5,
      name: "Metformin 500mg",
      genericName: "Metformin",
      category: "diabetes",
      manufacturer: "Merck",
      strength: "500mg",
      form: "Tablet",
      packSize: "90 tablets",
      price: 95.00,
      bulkPrice: 85.00,
      minBulkQuantity: 12,
      stock: 450,
      image: "https://img.icons8.com/color/96/000000/tablet.png",
      description: "First-line medication for type 2 diabetes management.",
      rating: 4.4,
      reviews: 78,
      featured: false,
      fdaApproved: true
    },
    {
      id: 6,
      name: "Cetirizine 10mg",
      genericName: "Cetirizine",
      category: "allergy",
      manufacturer: "UCB",
      strength: "10mg",
      form: "Tablet",
      packSize: "30 tablets",
      price: 55.00,
      bulkPrice: 48.00,
      minBulkQuantity: 10,
      stock: 950,
      image: "https://img.icons8.com/color/96/000000/allergy.png",
      description: "Non-drowsy antihistamine for allergy relief.",
      rating: 4.3,
      reviews: 156,
      featured: false,
      fdaApproved: true
    },
    {
      id: 7,
      name: "Vitamin D3 1000IU",
      genericName: "Cholecalciferol",
      category: "vitamins",
      manufacturer: "Nature Made",
      strength: "1000IU",
      form: "Softgel",
      packSize: "120 softgels",
      price: 65.00,
      bulkPrice: 55.00,
      minBulkQuantity: 20,
      stock: 1800,
      image: "https://img.icons8.com/color/96/000000/vitamin.png",
      description: "Essential vitamin for bone health and immune support.",
      rating: 4.9,
      reviews: 203,
      featured: true,
      fdaApproved: true
    },
    {
      id: 8,
      name: "Aspirin 100mg",
      genericName: "Acetylsalicylic Acid",
      category: "pain-relief",
      manufacturer: "Bayer",
      strength: "100mg",
      form: "Tablet",
      packSize: "100 tablets",
      price: 25.00,
      bulkPrice: 20.00,
      minBulkQuantity: 25,
      stock: 2200,
      image: "https://img.icons8.com/color/96/000000/aspirin.png",
      description: "Pain relief and blood thinning medication.",
      rating: 4.2,
      reviews: 89,
      featured: false,
      fdaApproved: true
    }
  ];

  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
    // Show success message
    console.log(`Added ${quantity} ${product.name} to order request`);
  };

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header */}
      <section className="relative pt-20 pb-8 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
        <motion.div
          style={{ y, opacity }}
          className="absolute inset-0 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50"
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center space-x-2 text-sm text-gray-600 mb-6"
          >
            <Link to="/partners" className="hover:text-green-600">Partners</Link>
            <ArrowRight className="w-4 h-4" />
            <span className="text-gray-900">{partner.name}</span>
          </motion.div>

          {/* Partner Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="h-16 w-16 flex items-center justify-center bg-gradient-to-br from-blue-100 to-green-100 rounded-lg border border-gray-200">
                  <img 
                    src={partner.logo} 
                    alt={partner.name}
                    className="h-10 w-10 object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div 
                    className="h-10 w-10 flex items-center justify-center text-gray-600 font-bold text-lg hidden"
                    style={{ display: 'none' }}
                  >
                    {partner.name.charAt(0).toUpperCase()}
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{partner.name}</h1>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      {renderStars(partner.rating)}
                      <span>({partner.reviews} reviews)</span>
                    </div>
                    <span>•</span>
                    <span>{partner.location}</span>
                    <span>•</span>
                    <span>Delivery: {partner.deliveryTime}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowCart(!showCart)}
                  className="relative bg-gradient-to-r from-green-600 to-blue-600 text-white p-3 rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-300"
                >
                  <ShoppingCart className="w-6 h-6" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </button>
                <Link
                  to="/partners"
                  className="p-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <ArrowLeft className="w-6 h-6 text-gray-600" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group flex flex-col h-full"
              >
                {/* Product Image */}
                <div className="relative h-32 bg-gray-50 flex items-center justify-center">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="h-20 w-20 object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div 
                    className="h-20 w-20 flex items-center justify-center text-gray-400 hidden"
                    style={{ display: 'none' }}
                  >
                    <Package className="h-12 w-12" />
                  </div>
                  {product.featured && (
                    <div className="absolute top-2 left-2">
                      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                        Featured
                      </div>
                    </div>
                  )}
                  {product.fdaApproved && (
                    <div className="absolute top-2 right-2">
                      <div className="bg-green-500 text-white p-1 rounded-full">
                        <Shield className="w-3 h-3" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-sm font-bold text-gray-900 mb-1 line-clamp-2">{product.name}</h3>
                  <p className="text-xs text-gray-600 mb-2">{product.genericName}</p>

                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex items-center space-x-1">
                      {renderStars(product.rating)}
                    </div>
                    <span className="text-xs text-gray-600">({product.reviews})</span>
                  </div>

                  <div className="space-y-1 mb-3 flex-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Strength:</span>
                      <span className="font-semibold">{product.strength}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Stock:</span>
                      <span className={`font-semibold ${product.stock < 100 ? 'text-red-600' : 'text-green-600'}`}>
                        {product.stock}
                      </span>
                    </div>
                  </div>

                  {/* Pricing */}
                  <div className="mb-3">
                    <div className="flex items-baseline space-x-2">
                      <span className="text-lg font-bold text-gray-900">₵{product.price}</span>
                      {product.bulkPrice < product.price && (
                        <span className="text-xs text-green-600 font-semibold">
                          Bulk: ₵{product.bulkPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2 mt-auto">
                    <button
                      onClick={() => addToCart(product, 1)}
                      className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white py-2 px-3 rounded-lg text-sm font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300"
                    >
                      Add to Order
                    </button>
                    <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <Heart className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Stock; 