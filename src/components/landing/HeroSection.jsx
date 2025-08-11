import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
        }}
      >
        {/* Green and Blue Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-600/40 via-blue-600/50 to-blue-900/60 opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/30 via-green-500/40 to-blue-800/50 opacity-50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Main Headline */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
          <span className="block">Revolutionizing</span>
          <span className="block">
            <span className="text-blue-200">Healthcare</span>
            <span className="text-white"> Technology</span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl lg:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto leading-relaxed">
          Connect with leading pharmaceutical suppliers, streamline your inventory management, 
          and transform your healthcare business with our innovative platform.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link
            to="/signup"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg text-base transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-lg"
          >
            Get Started Today
          </Link>
          <Link
            to="/about"
            className="bg-transparent hover:bg-white hover:text-blue-900 text-white font-semibold py-3 px-6 rounded-lg text-base border-2 border-white transition-all duration-300 transform hover:scale-105"
          >
            Learn More
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2 drop-shadow-lg">500+</div>
            <div className="text-white font-semibold text-lg">Healthcare Partners</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2 drop-shadow-lg">10K+</div>
            <div className="text-white font-semibold text-lg">Products Available</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2 drop-shadow-lg">24/7</div>
            <div className="text-white font-semibold text-lg">Support Available</div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-blue-300 rounded-full opacity-20 animate-pulse delay-1000"></div>
      <div className="absolute bottom-40 left-20 w-12 h-12 bg-blue-500 rounded-full opacity-20 animate-pulse delay-2000"></div>

      {/* Bottom Fade Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default HeroSection;
