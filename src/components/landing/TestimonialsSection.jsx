import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Dr. Sarah Mensah",
      role: "Chief Pharmacist",
      company: "Accra City Pharmacy",
      rating: 5,
      content: "MedConnect has revolutionized how we manage our pharmaceutical inventory. The platform's efficiency has reduced our stock-out incidents by 80% and improved our customer satisfaction significantly.",
      highlight: "80% reduction in stock-outs"
    },
    {
      name: "Michael Osei",
      role: "Operations Manager",
      company: "Kumasi Medical Supplies",
      rating: 5,
      content: "The real-time analytics and supplier network have transformed our business operations. We've expanded our product range by 40% while maintaining quality standards.",
      highlight: "40% product range expansion"
    },
    {
      name: "Dr. Grace Addo",
      role: "Hospital Administrator",
      company: "Tamale Regional Hospital",
      rating: 5,
      content: "MedConnect's secure platform ensures we maintain FDA compliance while streamlining our procurement process. The 24/7 support team is exceptional.",
      highlight: "100% FDA compliance"
    }
  ];

  const current = testimonials[currentTestimonial];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 text-sm font-medium rounded-full mb-6">
            <Star className="w-4 h-4 mr-2 fill-current" />
            Trusted by Healthcare Professionals
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            What Our Partners Say
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join hundreds of healthcare professionals who trust MedConnect to streamline their pharmaceutical operations and grow their businesses.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 relative">
            {/* Quote Icon */}
            <div className="absolute top-8 right-8 text-blue-100">
              <Quote className="w-16 h-16" />
            </div>

            {/* Rating */}
            <div className="flex items-center mb-6">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>

            {/* Testimonial Content */}
            <blockquote className="text-xl lg:text-2xl text-gray-700 mb-8 leading-relaxed">
              "{current.content}"
            </blockquote>

            {/* Highlight */}
            <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-8">
              {current.highlight}
            </div>

            {/* Author Info */}
            <div className="flex items-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mr-4">
                {current.name.charAt(0)}
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-lg">{current.name}</div>
                <div className="text-gray-600">{current.role}</div>
                <div className="text-blue-600 font-medium">{current.company}</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center mt-8 space-x-4">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentTestimonial ? 'bg-blue-600 w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">Trusted by leading healthcare institutions across Ghana</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-gray-400">FDA</div>
            <div className="text-2xl font-bold text-gray-400">WHO</div>
            <div className="text-2xl font-bold text-gray-400">Ghana FDA</div>
            <div className="text-2xl font-bold text-gray-400">ISO 27001</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection; 