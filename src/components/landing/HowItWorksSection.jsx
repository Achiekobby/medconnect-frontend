import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import * as THREE from "three";
import {
  UserPlus,
  Search,
  Handshake,
  Truck,
  CheckCircle,
  ArrowRight,
  Shield,
  TrendingUp,
  Clock,
  Award,
} from "lucide-react";

const HowItWorksSection = () => {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [isCanvasVisible, setIsCanvasVisible] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // Three.js Scene Setup
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create floating particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 100;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 20;
    }

    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(posArray, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.02,
      color: "#16a34a",
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    const particlesMesh = new THREE.Points(
      particlesGeometry,
      particlesMaterial
    );
    scene.add(particlesMesh);

    // Create floating cubes
    const cubes = [];
    for (let i = 0; i < 5; i++) {
      const geometry = new THREE.BoxGeometry(0.1, 0.1, 0.1);
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(i * 0.2, 0.7, 0.5),
        transparent: true,
        opacity: 0.3,
      });
      const cube = new THREE.Mesh(geometry, material);
      cube.position.set(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      );
      scene.add(cube);
      cubes.push(cube);
    }

    // Create connection lines
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = [];

    for (let i = 0; i < 3; i++) {
      const start = new THREE.Vector3(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8
      );
      const end = new THREE.Vector3(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8
      );

      linePositions.push(start.x, start.y, start.z, end.x, end.y, end.z);
    }

    lineGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3)
    );
    const lineMaterial = new THREE.LineBasicMaterial({
      color: "#3b82f6",
      transparent: true,
      opacity: 0.4,
    });
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    camera.position.z = 5;

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Rotate particles
      particlesMesh.rotation.x += 0.001;
      particlesMesh.rotation.y += 0.002;

      // Animate cubes
      cubes.forEach((cube, index) => {
        cube.rotation.x += 0.01 + index * 0.002;
        cube.rotation.y += 0.01 + index * 0.002;
        cube.position.y += Math.sin(Date.now() * 0.001 + index) * 0.001;
      });

      // Rotate lines
      lines.rotation.x += 0.001;
      lines.rotation.y += 0.002;

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [isCanvasVisible]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsCanvasVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      icon: UserPlus,
      title: "Register & Verify",
      description:
        "Create your account and get verified as a wholesaler or retailer",
      details:
        "Complete your profile, upload required documents, and get FDA-approved verification within 24 hours.",
      color: "green",
      duration: "24 hours",
    },
    {
      icon: Search,
      title: "Discover Partners",
      description: "Browse verified wholesalers or retailers in your network",
      details:
        "Use advanced filters to find partners based on location, product categories, and business requirements.",
      color: "blue",
      duration: "Instant",
    },
    {
      icon: Handshake,
      title: "Connect & Negotiate",
      description: "Initiate conversations and negotiate terms directly",
      details:
        "Use our secure messaging system to discuss pricing, delivery terms, and payment arrangements.",
      color: "purple",
      duration: "Real-time",
    },
    {
      icon: Truck,
      title: "Order & Deliver",
      description: "Place orders and track deliveries in real-time",
      details:
        "Generate orders, track shipments, and receive delivery confirmations with full transparency.",
      color: "orange",
      duration: "1-3 days",
    },
    {
      icon: CheckCircle,
      title: "Complete Transaction",
      description: "Verify delivery and complete payment coordination",
      details:
        "Confirm product quality, coordinate payments through preferred methods, and maintain transaction records.",
      color: "indigo",
      duration: "Immediate",
    },
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Secure & Compliant",
      description: "FDA-compliant platform with end-to-end encryption",
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Access your network anytime, anywhere",
    },
    {
      icon: TrendingUp,
      title: "Growth Focused",
      description: "Expand your business with verified partners",
    },
    {
      icon: Award,
      title: "Quality Assured",
      description: "All partners are pre-verified and trusted",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      rotate: [-2, 2, -2],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const getColorClasses = (color) => {
    const colors = {
      green: "from-green-500 to-green-600 text-green-600 bg-green-100",
      blue: "from-blue-500 to-blue-600 text-blue-600 bg-blue-100",
      purple: "from-purple-500 to-purple-600 text-purple-600 bg-purple-100",
      orange: "from-orange-500 to-orange-600 text-orange-600 bg-orange-100",
      indigo: "from-indigo-500 to-indigo-600 text-indigo-600 bg-indigo-100",
    };
    return colors[color] || colors.green;
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white overflow-hidden"
    >
      {/* Three.js Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        style={{ zIndex: 1 }}
      />

      {/* Section Transition */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-gray-50 to-transparent z-10"></div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden z-5">
        <motion.div
          className="absolute top-32 left-1/4 w-40 h-40 bg-gradient-to-br from-green-200/10 to-blue-200/10 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-32 right-1/4 w-32 h-32 bg-gradient-to-br from-blue-200/10 to-purple-200/10 rounded-full blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 25, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-3">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #16a34a 1px, transparent 0)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <Award className="w-4 h-4" />
            </motion.div>
            <span>Simple Process</span>
          </motion.div>

          <motion.h2
            style={{ y, opacity }}
            className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            How MedConnect
            <motion.span
              className="block bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ backgroundSize: "200% 100%" }}
            >
              Works for You
            </motion.span>
          </motion.h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our streamlined process connects wholesalers and retailers in just 5
            simple steps. From registration to delivery, we handle everything
            securely and efficiently.
          </p>
        </motion.div>

                {/* Steps Process */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative mb-20"
        >
          {/* 3D Connection Visualization */}
          <div className="relative h-32 mb-12 hidden lg:block">
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-full max-w-4xl h-1 bg-gradient-to-r from-green-400 via-blue-400 to-indigo-400 rounded-full relative overflow-hidden"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeOut" }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              </motion.div>
              
              {/* Floating 3D Elements */}
              {[0, 1, 2, 3, 4].map((index) => (
                <motion.div
                  key={index}
                  className="absolute w-4 h-4 bg-gradient-to-br from-green-500 to-blue-600 rounded-full shadow-lg"
                  style={{
                    left: `${(index / 4) * 100}%`,
                    transform: 'translateX(-50%)'
                  }}
                  initial={{ scale: 0, y: 20 }}
                  whileInView={{ scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  animate={{
                    y: [0, -10, 0],
                    scale: [1, 1.2, 1],
                  }}
                  
                />
              ))}
            </div>
          </div>
          
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-green-200 via-blue-200 to-indigo-200 rounded-full transform -translate-y-1/2 hidden lg:block" />
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4 items-stretch">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                variants={itemVariants}
                className="relative group"
              >
                {/* Step Card */}
                <motion.div 
                  className="relative bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center h-full flex flex-col"
                  whileHover={{ 
                    rotateY: [0, 5, 0],
                    rotateX: [0, -5, 0]
                  }}
                  transition={{ duration: 0.3 }}
                  style={{
                    transformStyle: 'preserve-3d',
                    perspective: '1000px'
                  }}
                >
                  {/* Step Number */}
                  <motion.div 
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {index + 1}
                    </div>
                  </motion.div>

                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-br ${
                      getColorClasses(step.color).split(" ")[0]
                    } ${
                      getColorClasses(step.color).split(" ")[1]
                    } rounded-2xl flex items-center justify-center mx-auto mb-4 mt-4 group-hover:scale-110 transition-transform duration-300`}
                    variants={floatingVariants}
                    animate="animate"
                    whileHover={{
                      rotateY: [0, 180, 360],
                      transition: { duration: 0.6 },
                    }}
                  >
                    <step.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-3 flex-grow">
                    {step.description}
                  </p>

                  {/* Duration Badge */}
                  <div className="inline-flex items-center space-x-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium mt-auto">
                    <Clock className="w-3 h-3" />
                    <span>{step.duration}</span>
                  </div>

                  {/* Details on Hover */}
                  <motion.div
                    className="absolute inset-0 bg-white rounded-2xl p-6 shadow-2xl border border-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-center"
                    initial={{ scale: 0.9 }}
                    whileHover={{ scale: 1 }}
                  >
                    <div>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {step.details}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Arrow (Desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowRight className="w-6 h-6 text-gray-400" />
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              variants={itemVariants}
              className="group relative"
            >
              <div className="relative bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center">
                <motion.div
                  className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                  variants={floatingVariants}
                  animate="animate"
                >
                  <benefit.icon className="w-6 h-6 text-white" />
                </motion.div>

                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {benefit.title}
                </h4>

                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <motion.div
            className="relative bg-gradient-to-r from-blue-50 to-green-50 rounded-3xl p-8 lg:p-12 border border-blue-200 overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            {/* Animated Background */}
            <motion.div
              className="absolute top-0 left-0 w-full h-full opacity-10"
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                background:
                  "radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(34, 197, 94, 0.1) 0%, transparent 50%)",
                backgroundSize: "200% 200%",
              }}
            />

            <div className="relative z-10">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Join hundreds of pharmaceutical businesses already using
                MedConnect. Start your journey today and experience the future
                of supply chain management.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.button
                  className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white text-lg font-semibold rounded-xl hover:from-blue-700 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  whileHover={{
                    scale: 1.05,
                    boxShadow:
                      "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Start Your Journey</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                </motion.button>

                <motion.button
                  className="inline-flex items-center space-x-3 px-8 py-4 border-2 border-gray-300 text-gray-700 text-lg font-semibold rounded-xl hover:border-blue-600 hover:text-blue-600 transition-all duration-300 bg-white"
                  whileHover={{
                    scale: 1.05,
                    borderColor: "#2563eb",
                    color: "#2563eb",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Learn More</span>
                  <motion.div
                    animate={{ y: [0, -2, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <TrendingUp className="w-5 h-5" />
                  </motion.div>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Section Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-10"></div>
    </section>
  );
};

export default HowItWorksSection;
