import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Store, Search, Star, MapPin,
  Eye, Heart,
  Shield, CheckCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/landing/Navbar';

const Partners = () => {
  const containerRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Mock data - replace with actual API calls
  const partners = [
    {
      id: 1,
      name: "MediPharm Ghana",
      logo: "https://img.icons8.com/color/96/000000/pharmacy.png",
      rating: 4.8,
      reviews: 156,
      location: "Accra, Ghana",
      category: "pharmaceuticals",
      specialties: ["Antibiotics", "Pain Relief", "Vitamins"],
      deliveryTime: "24-48 hours",
      minOrder: "₵500",
      products: 1250,
      verified: true,
      featured: true,
      description: "Leading pharmaceutical wholesaler with FDA Ghana certification. Specializing in quality medications and reliable delivery.",
      contact: {
        phone: "+233 20 123 4567",
        email: "info@medipharm.gh"
      },
      badges: ["FDA Certified", "24/7 Support", "Bulk Discounts"]
    },
    {
      id: 2,
      name: "HealthCare Plus",
      logo: "https://img.icons8.com/color/96/000000/medical-doctor.png",
      rating: 4.6,
      reviews: 89,
      location: "Kumasi, Ghana",
      category: "medical-supplies",
      specialties: ["Medical Devices", "Surgical Supplies", "Diagnostic Tools"],
      deliveryTime: "48-72 hours",
      minOrder: "₵300",
      products: 890,
      verified: true,
      featured: false,
      description: "Comprehensive medical supplies wholesaler serving healthcare facilities across Ghana with quality products.",
      contact: {
        phone: "+233 20 987 6543",
        email: "sales@healthcareplus.gh"
      },
      badges: ["ISO Certified", "Express Delivery", "Technical Support"]
    },
    {
      id: 3,
      name: "PharmaLink Solutions",
      logo: "https://img.icons8.com/color/96/000000/pills.png",
      rating: 4.9,
      reviews: 234,
      location: "Tema, Ghana",
      category: "pharmaceuticals",
      specialties: ["Generic Medicines", "Specialty Drugs", "OTC Products"],
      deliveryTime: "12-24 hours",
      minOrder: "₵750",
      products: 2100,
      verified: true,
      featured: true,
      description: "Premium pharmaceutical distributor with extensive inventory and fastest delivery times in the region.",
      contact: {
        phone: "+233 20 555 1234",
        email: "contact@pharmalink.gh"
      },
      badges: ["Premium Partner", "Same Day Delivery", "Quality Guarantee"]
    },
    {
      id: 4,
      name: "MedSupply Ghana",
      logo: "https://img.icons8.com/color/96/000000/stethoscope.png",
      rating: 4.4,
      reviews: 67,
      location: "Takoradi, Ghana",
      category: "medical-supplies",
      specialties: ["Laboratory Equipment", "Dental Supplies", "Emergency Kits"],
      deliveryTime: "72-96 hours",
      minOrder: "₵200",
      products: 650,
      verified: true,
      featured: false,
      description: "Specialized medical equipment and supplies wholesaler with focus on laboratory and dental products.",
      contact: {
        phone: "+233 20 777 8888",
        email: "info@medsupply.gh"
      },
      badges: ["Specialized Equipment", "Installation Support", "Warranty"]
    },
    {
      id: 5,
      name: "Ghana Pharma Hub",
      logo: "https://img.icons8.com/color/96/000000/leaf.png",
      rating: 4.7,
      reviews: 123,
      location: "Accra, Ghana",
      category: "pharmaceuticals",
      specialties: ["Traditional Medicine", "Herbal Supplements", "Wellness Products"],
      deliveryTime: "24-48 hours",
      minOrder: "₵400",
      products: 980,
      verified: true,
      featured: false,
      description: "Innovative pharmaceutical wholesaler combining traditional and modern medicine for comprehensive healthcare solutions.",
      contact: {
        phone: "+233 20 444 5678",
        email: "hello@ghanapharma.gh"
      },
      badges: ["Traditional Medicine", "Wellness Focus", "Natural Products"]
    },
    {
      id: 6,
      name: "MedTech Solutions",
      logo: "https://img.icons8.com/color/96/000000/technology.png",
      rating: 4.5,
      reviews: 78,
      location: "Cape Coast, Ghana",
      category: "medical-supplies",
      specialties: ["Digital Health", "Telemedicine", "Health Monitoring"],
      deliveryTime: "48-72 hours",
      minOrder: "₵600",
      products: 450,
      verified: true,
      featured: false,
      description: "Cutting-edge medical technology and digital health solutions for modern healthcare facilities.",
      contact: {
        phone: "+233 20 333 9999",
        email: "tech@medtech.gh"
      },
      badges: ["Digital Health", "Tech Support", "Training Available"]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Categories', count: partners.length },
    { id: 'pharmaceuticals', name: 'Pharmaceuticals', count: partners.filter(p => p.category === 'pharmaceuticals').length },
    { id: 'medical-supplies', name: 'Medical Supplies', count: partners.filter(p => p.category === 'medical-supplies').length }
  ];

  const sortOptions = [
    { value: 'rating', label: 'Highest Rated' },
    { value: 'products', label: 'Most Products' },
    { value: 'delivery', label: 'Fastest Delivery' },
    { value: 'name', label: 'Name A-Z' }
  ];

  const filteredPartners = partners
    .filter(partner => {
      const matchesSearch = partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           partner.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || partner.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating': return b.rating - a.rating;
        case 'products': return b.products - a.products;
        case 'delivery': return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
        case 'name': return a.name.localeCompare(b.name);
        default: return 0;
      }
    });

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
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-12 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
        <motion.div
          style={{ y, opacity }}
          className="absolute inset-0 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50"
        />
        
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-1/4 w-64 h-64 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <motion.div
            className="absolute bottom-20 right-1/4 w-48 h-48 bg-gradient-to-br from-purple-500/10 to-green-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, -25, 0],
              y: [0, 15, 0],
              scale: [1, 0.9, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 5
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-4">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Partners</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with trusted wholesaler partners across Ghana. Browse their inventory, compare prices, and schedule bulk deliveries.
            </p>
          </motion.div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search */}
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search partners, specialties, or products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name} ({category.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                {filteredPartners.length} Partner{filteredPartners.length !== 1 ? 's' : ''} Found
              </h2>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Shield className="w-4 h-4" />
                <span>All partners are verified and FDA Ghana compliant</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPartners.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group flex flex-col h-full"
              >
                {/* Partner Header */}
                <div className="relative p-6 flex-1">
                  <div className="flex items-center justify-between mb-4">
                                         <div className="flex items-center space-x-3">
                       <div className="h-12 w-12 flex items-center justify-center bg-gradient-to-br from-blue-100 to-green-100 rounded-lg border border-gray-200">
                         {partner.logo ? (
                           <img 
                             src={partner.logo} 
                             alt={partner.name}
                             className="h-8 w-8 object-contain"
                             onError={(e) => {
                               e.target.style.display = 'none';
                               e.target.nextSibling.style.display = 'flex';
                             }}
                           />
                         ) : null}
                         <div 
                           className={`h-8 w-8 flex items-center justify-center text-gray-600 font-bold text-sm ${partner.logo ? 'hidden' : 'flex'}`}
                           style={{ display: partner.logo ? 'none' : 'flex' }}
                         >
                           {partner.name.charAt(0).toUpperCase()}
                         </div>
                       </div>
                      {partner.featured && (
                        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                          Featured
                        </div>
                      )}
                    </div>
                    {partner.verified && (
                      <div className="flex items-center space-x-1 text-green-600">
                        <CheckCircle className="w-5 h-5" />
                        <span className="text-xs font-semibold">Verified</span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">{partner.name}</h3>
                  
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="flex items-center space-x-1">
                      {renderStars(partner.rating)}
                    </div>
                    <span className="text-sm text-gray-600">({partner.reviews} reviews)</span>
                  </div>

                  <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
                    <MapPin className="w-4 h-4" />
                    <span>{partner.location}</span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4">{partner.description}</p>

                  {/* Specialties */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Specialties:</h4>
                    <div className="flex flex-wrap gap-2">
                      {partner.specialties.map((specialty, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {partner.badges.map((badge, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Partner Stats */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-gray-600">Products</div>
                      <div className="font-semibold text-gray-900">{partner.products.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Delivery</div>
                      <div className="font-semibold text-gray-900">{partner.deliveryTime}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Min Order</div>
                      <div className="font-semibold text-gray-900">{partner.minOrder}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Rating</div>
                      <div className="font-semibold text-gray-900">{partner.rating}/5</div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-6 border-t border-gray-100 mt-auto">
                  <div className="flex space-x-3">
                    <Link
                      to={`/partners/${partner.id}/stock`}
                      className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300 text-center group-hover:shadow-lg"
                    >
                      <div className="flex items-center justify-center space-x-2">
                        <Eye className="w-4 h-4" />
                        <span>View Stock</span>
                      </div>
                    </Link>
                    <button className="p-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                      <Heart className="w-5 h-5 text-gray-400" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredPartners.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Store className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No partners found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Partners; 