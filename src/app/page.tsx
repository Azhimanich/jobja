'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle, Clock, Shield, Star, ArrowRight, Globe, Zap, Users, Headphones, Facebook } from 'lucide-react';

export default function Home() {
  const [selectedPackage, setSelectedPackage] = useState('');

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
      description: 'Tidak sekedar membuat sistem digital, kami memastikan sistem anda berjalan optimal dengan Garansi maintenance full 1 tahun.'
    },
    {
      icon: Star,
      title: 'Terjangkau',
      description: 'Kami menawarkan beragam paket pembuatan sistem digital yang terjangkau untuk personal, UMKM, maupun perusahaan.'
    },
    {
      icon: Headphones,
      title: 'Full Support',
      description: 'Tim support kami siap 24 jam membantu kendala sistem digital Anda. Support online via WhatsApp untuk troubleshooting cepat.'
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative container mx-auto px-4 py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Solusi Digital Sistem Terpercaya!
            </h1>
            <p className="text-xl md:text-2xl mb-4 font-semibold">
              Wujudkan Sistem Digital Impian Anda
            </p>
            <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Fokus pada bisnis inti Anda, biarkan kami yang handle pembuatan sistem digital, website, PWA, dan aplikasi custom untuk kebutuhan usaha Anda.
            </p>
            <button
              onClick={() => handleWhatsAppClick('Konsultasi Gratis')}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg inline-flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Hubungi Kami Sekarang
            </button>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-24 text-blue-50" viewBox="0 0 1440 120" fill="currentColor">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Mengapa Memilih Jasa Pembuatan Sistem Digital Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Dapatkan Sistem Digital Professional Untuk Meningkatkan Efisiensi & Produktivitas Bisnis Anda
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">{feature.title}</h3>
                <p className="text-gray-600 text-center">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Paket Layanan Sistem Digital
            </h2>
            <p className="text-xl text-gray-600">
              Pilih paket yang sesuai dengan kebutuhan sistem digital dan pengembangan aplikasi Anda
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 ${
                  pkg.popular ? 'ring-4 ring-blue-500' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-blue-500 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
                    POPULER
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{pkg.name}</h3>
                  <p className="text-gray-600 mb-4">{pkg.description}</p>
                  <div className="text-3xl font-bold text-blue-600 mb-6">{pkg.price}</div>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => handleWhatsAppClick(pkg.whatsapp)}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    Pilih Paket
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Proses Pengembangan Sistem Digital
            </h2>
            <p className="text-xl text-gray-600">Proses development yang terstruktur untuk sistem digital impian Anda</p>
          </div>
          <div className="max-w-4xl mx-auto">
            {process.map((item, index) => (
              <div key={index} className="flex gap-6 mb-8">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {item.step}
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Tunggu Apa Lagi ? Hubungi Kami Sekarang Juga!
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Transformasi Digital Bisnis Anda Dimulai Dari Sini!
          </p>
          <button
            onClick={() => handleWhatsAppClick('Konsultasi Gratis')}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg inline-flex items-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Konsultasi Gratis
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Hubungi Kami</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <a
              href="https://api.whatsapp.com/send?phone=6285327555546&text=Hello Web Developer, saya mau buat website..."
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center text-center hover:text-blue-400 transition-colors"
            >
              <Phone className="w-8 h-8 mb-3" />
              <span className="font-semibold">085-327-5555-46</span>
              <span className="text-sm text-gray-400">WhatsApp</span>
            </a>
            <a
              href="https://facebook.com/jobja.digital"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center text-center hover:text-blue-400 transition-colors"
            >
              <Facebook className="w-8 h-8 mb-3" />
              <span className="font-semibold">jobja.digital</span>
              <span className="text-sm text-gray-400">Facebook</span>
            </a>
            <a
              href="mailto:order@jasabuatweb.id"
              className="flex flex-col items-center text-center hover:text-blue-400 transition-colors"
            >
              <Mail className="w-8 h-8 mb-3" />
              <span className="font-semibold">order@jasabuatweb.id</span>
              <span className="text-sm text-gray-400">Email</span>
            </a>
            <a
              href="https://maps.app.goo.gl/PdBFvhkAxfVFbpxE7"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center text-center hover:text-blue-400 transition-colors"
            >
              <MapPin className="w-8 h-8 mb-3" />
              <span className="font-semibold">Jl. Sengon No.178 AA</span>
              <span className="text-sm text-gray-400">Alamat</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2">© 2026 jobja.digital - Solusi Sistem Digital Terpercaya</p>
        </div>
      </footer>
    </div>
  );
}
