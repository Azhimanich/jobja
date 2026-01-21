'use client';

import { useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Phone, Mail, MapPin, CheckCircle, Clock, Shield, ArrowRight, Globe, Zap, Users, Headphones, Facebook, Sparkles, TrendingUp, Award, Rocket } from 'lucide-react';

export default function Home() {
  const [selectedPackage, setSelectedPackage] = useState('');
  const { scrollY } = useScroll();
  
  const heroY = useTransform(scrollY, [0, 300], [0, -50]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  const packages = [
    {
      name: 'Paket Standar',
      price: 'Mulai dari Rp 1 Juta',
      description: 'Company Profile, Landing Page, Web Personal, Sistem Informasi Dasar',
      features: [
        'Design Profesional',
        '5 Halaman Website',
        'Responsive Design',
        'Form Kontak',
        'SEO Basic',
        'Gratis Domain 1 Tahun',
        'Hosting 1 GB',
        'Garansi 1 Tahun'
      ],
      whatsapp: 'Paket Standar'
    },
    {
      name: 'Paket Medium',
      price: 'Mulai dari Rp 2 Juta',
      description: 'Sistem Informasi, Web App, Dashboard Admin, Database Management',
      features: [
        'Semua fitur Paket Standar',
        '10 Halaman Website',
        'CMS Admin Panel',
        'Blog System',
        'Gallery/Portfolio',
        'Google Maps Integration',
        'Social Media Integration',
        'Live Chat Support',
        'Hosting 5 GB'
      ],
      whatsapp: 'Paket Medium',
      popular: true
    },
    {
      name: 'Paket Custom Pro',
      price: 'Mulai dari Rp 4 Juta',
      description: 'PWA, ERP System, Custom Web Application, API Development',
      features: [
        'Semua fitur Paket Medium',
        'Unlimited Pages',
        'Custom System Development',
        'E-Commerce Full',
        'Payment Gateway',
        'Advanced SEO',
        'API Integration',
        'Custom Dashboard',
        'Unlimited Hosting',
        'Priority Support 24/7'
      ],
      whatsapp: 'Paket Custom Pro'
    }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Bergaransi',
      description: 'Tidak sekedar membuat sistem digital, kami memastikan sistem anda berjalan optimal dengan Garansi maintenance full 1 tahun.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: TrendingUp,
      title: 'Terjangkau',
      description: 'Kami menawarkan beragam paket pembuatan sistem digital yang terjangkau untuk personal, UMKM, maupun perusahaan.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Headphones,
      title: 'Full Support',
      description: 'Tim support kami siap 24 jam membantu kendala sistem digital Anda. Support online via WhatsApp untuk troubleshooting cepat.',
      gradient: 'from-green-500 to-emerald-500'
    }
  ];

  const process = [
    {
      step: 1,
      title: 'Konsultasi',
      description: 'Konsultasikan kebutuhan sistem digital & aplikasi Anda. Tersedia layanan konsultasi tatap muka untuk area Jogja dan sekitarnya. Kami analisis requirements dan tawarkan solusi teknologi terbaik.'
    },
    {
      step: 2,
      title: 'Pembayaran DP',
      description: 'DP mulai dari 20% sebagai tanda dimulainya project. Khusus paket Special Promo wajib full dimuka.'
    },
    {
      step: 3,
      title: 'Pengumpulan Data',
      description: 'Kirimkan data dan requirements sistem yang dibutuhkan. Kami develop sistem digital Anda sesuai timeline yang disepakati.'
    },
    {
      step: 4,
      title: 'Revisi',
      description: 'Anda dapat review dan testing sistem yang kami buat. Kami akan perbaiki sesuai feedback Anda hingga sistem optimal.'
    },
    {
      step: 5,
      title: 'Penyerahan',
      description: 'Pelunasan & Penyerahan akses sistem digital. Anda dapat langsung mengelola dan mengoperasikan sistem Anda.'
    }
  ];

  const handleWhatsAppClick = (packageName: string) => {
    const message = `Hello Web Developer, saya tertarik dengan paket pembuatan sistem digital *${packageName}*, bisa minta informasinya lebih lanjut..`;
    const whatsappUrl = `https://api.whatsapp.com/send?phone=6285327555546&text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 animate-gradient"
          style={{ y: heroY, opacity: heroOpacity }}
        />
        
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"
            animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-40 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"
            animate={{ x: [0, -100, 0], y: [0, 50, 0] }}
            transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          />
          <motion.div
            className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"
            animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
            transition={{ duration: 10, repeat: Infinity, delay: 4 }}
          />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 py-24 lg:py-32">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 text-white text-sm font-medium"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              Solusi Digital Terdepan di Indonesia
            </motion.div>
            
            <motion.h1 
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Solusi Digital Sistem
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
                Terpercaya!
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl mb-4 font-semibold text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Wujudkan Sistem Digital Impian Anda
            </motion.p>
            
            <motion.p 
              className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto text-white/90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Fokus pada bisnis inti Anda, biarkan kami yang handle pembuatan sistem digital, website, PWA, dan aplikasi custom untuk kebutuhan usaha Anda.
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <motion.button
                onClick={() => handleWhatsAppClick('Konsultasi Gratis')}
                className="bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all shadow-2xl inline-flex items-center gap-2 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-5 h-5 group-hover:animate-pulse" />
                Hubungi Kami Sekarang
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-bold py-4 px-8 rounded-full text-lg transition-all border border-white/30 inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Rocket className="w-5 h-5" />
                Lihat Portfolio
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-24 text-slate-50" viewBox="0 0 1440 120" fill="currentColor">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 gradient-text"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            Mengapa Memilih Jasa Pembuatan Sistem Digital Kami
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            Dapatkan Sistem Digital Professional Untuk Meningkatkan Efisiensi & Produktivitas Bisnis Anda
          </motion.p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="relative bg-white rounded-2xl shadow-xl p-8 h-full overflow-hidden group-hover:shadow-2xl transition-all duration-300">
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                <motion.div 
                  className={`w-20 h-20 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon className="w-10 h-10 text-white" />
                </motion.div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">{feature.description}</p>
                
                {/* Decorative element */}
                <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full opacity-50 blur-xl" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-10 left-10 w-64 h-64 bg-gradient-to-br from-pink-200 to-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"
            animate={{ scale: [1.2, 1, 1.2] }}
            transition={{ duration: 8, repeat: Infinity, delay: 2 }}
          />
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 gradient-text"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              Paket Layanan Sistem Digital
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-600"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              Pilih paket yang sesuai dengan kebutuhan sistem digital dan pengembangan aplikasi Anda
            </motion.p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -15 }}
              >
                {pkg.popular && (
                  <motion.div 
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    viewport={{ once: true }}
                  >
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      🔥 POPULER
                    </div>
                  </motion.div>
                )}
                
                <div className={`relative bg-white rounded-3xl shadow-xl overflow-hidden h-full transition-all duration-300 ${
                  pkg.popular ? 'ring-4 ring-gradient-to-r from-orange-400 to-red-400 shadow-2xl' : ''
                }`}>
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-3 transition-opacity duration-300" />
                  
                  <div className="relative p-8">
                    <div className="text-center mb-6">
                      <motion.h3 
                        className="text-2xl font-bold text-gray-800 mb-2"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                      >
                        {pkg.name}
                      </motion.h3>
                      <p className="text-gray-600 mb-4 text-sm">{pkg.description}</p>
                      <motion.div 
                        className="text-3xl font-bold gradient-text mb-6"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {pkg.price}
                      </motion.div>
                    </div>
                    
                    <ul className="space-y-3 mb-8">
                      {pkg.features.map((feature, idx) => (
                        <motion.li 
                          key={idx} 
                          className="flex items-start gap-3 group/item"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * idx }}
                          viewport={{ once: true }}
                        >
                          <motion.div
                            className="w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                            whileHover={{ scale: 1.2, rotate: 360 }}
                            transition={{ duration: 0.4 }}
                          >
                            <CheckCircle className="w-4 h-4 text-white" />
                          </motion.div>
                          <span className="text-gray-700 text-sm group-hover/item:text-gray-900 transition-colors">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                    
                    <motion.button
                      onClick={() => handleWhatsAppClick(pkg.whatsapp)}
                      className={`w-full font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg ${
                        pkg.popular 
                          ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white' 
                          : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Phone className="w-5 h-5" />
                      Pilih Paket
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-white via-slate-50 to-blue-50 relative">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 gradient-text"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            Proses Pengembangan Sistem Digital
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            Proses development yang terstruktur untuk sistem digital impian Anda
          </motion.p>
        </motion.div>
        
        <div className="max-w-4xl mx-auto">
          {process.map((item, index) => (
            <motion.div 
              key={index} 
              className="flex gap-6 mb-8 group"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ x: 10 }}
            >
              <div className="flex-shrink-0">
                <motion.div 
                  className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {item.step}
                </motion.div>
              </div>
              <div className="flex-grow bg-white rounded-2xl p-6 shadow-lg group-hover:shadow-xl transition-all duration-300 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-3 transition-all duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 animate-gradient"
          initial={{ scale: 1.2 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        />
        
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-10 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl"
            animate={{ x: [0, 100, 0], y: [0, -30, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-10 right-20 w-32 h-32 bg-white/10 rounded-full blur-xl"
            animate={{ x: [0, -100, 0], y: [0, 30, 0] }}
            transition={{ duration: 15, repeat: Infinity, delay: 5 }}
          />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 text-white text-sm font-medium"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <TrendingUp className="w-4 h-4" />
              100+ Proyek Berhasil
            </motion.div>
            
            <motion.h2 
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              Tunggu Apa Lagi ? Hubungi Kami Sekarang Juga!
            </motion.h2>
            
            <motion.p 
              className="text-xl mb-8 max-w-2xl mx-auto text-white/90"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              Transformasi Digital Bisnis Anda Dimulai Dari Sini!
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
            >
              <motion.button
                onClick={() => handleWhatsAppClick('Konsultasi Gratis')}
                className="bg-white text-indigo-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-full text-lg transition-all shadow-2xl inline-flex items-center gap-2 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-5 h-5 group-hover:animate-pulse" />
                Konsultasi Gratis
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-bold py-4 px-8 rounded-full text-lg transition-all border border-white/30 inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Award className="w-5 h-5" />
                Lihat Testimoni
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-10"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full mix-blend-multiply filter blur-xl opacity-10"
            animate={{ scale: [1.3, 1, 1.3] }}
            transition={{ duration: 10, repeat: Infinity, delay: 3 }}
          />
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              Hubungi Kami
            </motion.h2>
            <motion.div 
              className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
            />
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <motion.a
              href="https://api.whatsapp.com/send?phone=6285327555546&text=Hello Web Developer, saya mau buat website..."
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <motion.div 
                className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                whileHover={{ rotate: 15 }}
              >
                <Phone className="w-8 h-8 text-white" />
              </motion.div>
              <span className="font-semibold text-lg mb-1">085-327-5555-46</span>
              <span className="text-sm text-gray-400">WhatsApp</span>
            </motion.a>
            
            <motion.a
              href="https://facebook.com/jobja.digital"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <motion.div 
                className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                whileHover={{ rotate: -15 }}
              >
                <Facebook className="w-8 h-8 text-white" />
              </motion.div>
              <span className="font-semibold text-lg mb-1">jobja.digital</span>
              <span className="text-sm text-gray-400">Facebook</span>
            </motion.a>
            
            <motion.a
              href="mailto:order@jasabuatweb.id"
              className="group flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <motion.div 
                className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                whileHover={{ rotate: 15 }}
              >
                <Mail className="w-8 h-8 text-white" />
              </motion.div>
              <span className="font-semibold text-lg mb-1">order@jasabuatweb.id</span>
              <span className="text-sm text-gray-400">Email</span>
            </motion.a>
            
            <motion.a
              href="https://maps.app.goo.gl/PdBFvhkAxfVFbpxE7"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <motion.div 
                className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                whileHover={{ rotate: -15 }}
              >
                <MapPin className="w-8 h-8 text-white" />
              </motion.div>
              <span className="font-semibold text-lg mb-1">Jl. Sengon No.178 AA</span>
              <span className="text-sm text-gray-400">Alamat</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-purple-600/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        />
        
        <div className="relative z-10 container mx-auto px-4">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <span className="text-2xl font-bold gradient-text">jobja.digital</span>
            </motion.div>
            
            <p className="text-gray-400 mb-6">Solusi Sistem Digital Terpercaya</p>
            
            <motion.div 
              className="flex justify-center gap-6 mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <motion.a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                Privacy Policy
              </motion.a>
              <span className="text-gray-600">|</span>
              <motion.a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                Terms of Service
              </motion.a>
            </motion.div>
            
            <motion.div 
              className="text-sm text-gray-500"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              © 2026 jobja.digital - All rights reserved
            </motion.div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
