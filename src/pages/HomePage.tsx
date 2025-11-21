import { ArrowDown, Palette, Scissors, Shirt, Award, Sun, Package } from 'lucide-react';

const HomePage = () => {
  const services = [
    {
      icon: <Palette size={48} />,
      title: 'Screen Printing',
      description: 'High quality screen printing for vibrant, long lasting designs on any fabric.',
    },
    {
      icon: <Scissors size={48} />,
      title: 'Embroidery',
      description: 'Professional embroidery services that add texture and elegance to your apparel.',
    },
    {
      icon: <Shirt size={48} />,
      title: 'Sublimation',
      description: 'Full color sublimation printing for stunning, all over designs.',
    },
    {
      icon: <Award size={48} />,
      title: 'Banners',
      description: 'Custom banners for events, businesses, and special occasions.',
    },
    {
      icon: <Sun size={48} />,
      title: 'Tanning Beds',
      description: 'Premium tanning services available.',
    },
    {
      icon: <Package size={48} />,
      title: 'Ad Specialty Items',
      description: 'Promotional products and branded merchandise for your business.',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-screen gradient-maroon flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#FFD700] rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FFD700] rounded-full filter blur-3xl"></div>
        </div>

        <div className="relative z-10 text-center px-4 slide-up">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-shadow">
            C &amp; M Printing &amp; Embroidery
          </h1>
          <p className="text-2xl md:text-3xl text-[#FFD700] mb-8 font-semibold">
            Quality Custom Apparel Since Day One
          </p>
          <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto leading-relaxed">
            Your trusted partner for screen printing, embroidery, and custom apparel in Stewartville, Minnesota.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#services"
              className="px-8 py-4 bg-[#FFD700] text-[#800020] font-bold text-lg rounded-lg hover-lift gold-glow transition-all duration-300"
            >
              Explore Services
            </a>
            <a
              href="tel:507-533-9201"
              className="px-8 py-4 bg-white text-[#800020] font-bold text-lg rounded-lg hover-lift transition-all duration-300"
            >
              Call Us Today
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown size={32} className="text-[#FFD700]" />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#800020] to-[#a00030] rounded-2xl overflow-hidden card-shadow-lg fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 lg:p-12">
              <div className="order-2 lg:order-1">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  End of Year Sale!
                </h2>
                <div className="w-24 h-1 bg-[#FFD700] mb-6"></div>
                <p className="text-xl text-gray-100 mb-6 leading-relaxed">
                  Don't miss out on incredible savings! Stock up on custom apparel and promotional items before the year ends.
                </p>
                <ul className="space-y-3 mb-8 text-gray-100">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-[#FFD700] rounded-full mr-3"></span>
                    <span>Special pricing on bulk orders</span>
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-[#FFD700] rounded-full mr-3"></span>
                    <span>Limited time discounts on all services</span>
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-[#FFD700] rounded-full mr-3"></span>
                    <span>Perfect for holiday gifts and team apparel</span>
                  </li>
                </ul>
                <a
                  href="tel:507-533-9201"
                  className="inline-block px-8 py-4 bg-[#FFD700] text-[#800020] font-bold text-lg rounded-lg hover-lift gold-glow transition-all duration-300"
                >
                  Call to Order Now
                </a>
              </div>
              <div className="order-1 lg:order-2 fade-in">
                <div className="bg-white rounded-lg p-4 card-shadow">
                  <img
                    src="/Screenshot 2025-11-20 112406.png"
                    alt="Year End Sale C&M Screenprinting & Embroidery"
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-5xl font-bold text-[#800020] mb-4">Our Services</h2>
            <div className="w-24 h-1 bg-[#FFD700] mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From custom apparel to promotional products, we offer a wide range of services to meet all your branding needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 card-shadow hover-lift fade-in border-t-4 border-[#800020]"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-[#800020] mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold text-[#800020] mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 gradient-maroon text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose C &amp; M?</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#FFD700] rounded-full p-2 mt-1">
                    <Award size={24} className="text-[#800020]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-[#FFD700]">Quality Craftsmanship</h3>
                    <p className="text-gray-200 leading-relaxed">
                      We take pride in every piece we create, ensuring the highest standards of quality and attention to detail.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-[#FFD700] rounded-full p-2 mt-1">
                    <Scissors size={24} className="text-[#800020]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-[#FFD700]">Expert Service</h3>
                    <p className="text-gray-200 leading-relaxed">
                      Our experienced team provides personalized guidance to bring your vision to life with precision and care.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-[#FFD700] rounded-full p-2 mt-1">
                    <Package size={24} className="text-[#800020]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-[#FFD700]">Fast Turnaround</h3>
                    <p className="text-gray-200 leading-relaxed">
                      We understand deadlines matter. Most orders are completed within 2 to 3 weeks without compromising quality.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="fade-in">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 card-shadow-lg border border-white/20">
                <h3 className="text-3xl font-bold text-[#FFD700] mb-6">Visit Us Today</h3>
                <div className="space-y-4 text-gray-200">
                  <p className="text-lg leading-relaxed">
                    Stop by our Stewartville location to discuss your project, browse samples, or get a quote. We are here to help you create something amazing.
                  </p>
                  <div className="pt-4 border-t border-white/20">
                    <p className="font-semibold text-white mb-2">120 S Main St, Stewartville, MN 55976</p>
                    <p className="mb-1">Mon to Fri: 7 AM to 6 PM</p>
                    <p>Sat: 9 AM to Noon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
