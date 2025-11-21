import { Palette, Scissors, Shirt, Award, Sun, Package, CheckCircle } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      icon: <Palette size={56} />,
      title: 'Screen Printing',
      description: 'Transform your designs into vibrant, durable prints that stand the test of time.',
      features: [
        'High quality plastisol and water based inks',
        'Perfect for large orders and team uniforms',
        'Vibrant colors that last wash after wash',
        'Custom designs and artwork assistance',
        'Competitive pricing for bulk orders',
      ],
    },
    {
      icon: <Scissors size={56} />,
      title: 'Embroidery',
      description: 'Add a touch of elegance with professional embroidery that elevates your brand.',
      features: [
        'Precision stitching for exceptional detail',
        'Perfect for corporate wear and uniforms',
        'Logos, monograms, and custom designs',
        'Durable and professional appearance',
        'Wide range of thread colors available',
      ],
    },
    {
      icon: <Shirt size={56} />,
      title: 'Sublimation',
      description: 'Create stunning full-color designs with our advanced sublimation printing technology.',
      features: [
        'Full color, photographic quality prints',
        'All over designs without limitations',
        'Soft, breathable finish',
        'Perfect for sportswear and athletic apparel',
        'Fade resistant and long lasting',
      ],
    },
    {
      icon: <Award size={56} />,
      title: 'Banners',
      description: 'Make a bold statement with custom banners for any occasion or business need.',
      features: [
        'Indoor and outdoor banner options',
        'Weather resistant materials',
        'Custom sizes to fit your space',
        'Full color printing available',
        'Perfect for events, promotions, and signage',
      ],
    },
    {
      icon: <Sun size={56} />,
      title: 'Tanning Beds',
      description: 'Relax and rejuvenate with our premium tanning services in a clean, comfortable environment.',
      features: [
        'State of the art tanning equipment',
        'Clean and well maintained facilities',
        'Flexible scheduling options',
        'Affordable packages available',
        'Friendly and knowledgeable staff',
      ],
    },
    {
      icon: <Package size={56} />,
      title: 'Ad Specialty Items',
      description: 'Boost your brand visibility with promotional products that leave a lasting impression.',
      features: [
        'Wide selection of promotional products',
        'Custom branding on all items',
        'Perfect for corporate gifts and events',
        'Competitive pricing on bulk orders',
        'Expert guidance on product selection',
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="gradient-maroon py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center slide-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow">Our Services</h1>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mb-6"></div>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            We offer a wide range of services to meet all your custom apparel, printing, and promotional needs. Quality and customer satisfaction are our top priorities.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-8 items-center fade-in`}
              >
                <div className="flex-1">
                  <div className="bg-white rounded-2xl p-8 card-shadow-lg hover-lift border-l-4 border-[#800020]">
                    <div className="text-[#800020] mb-6">{service.icon}</div>
                    <h2 className="text-4xl font-bold text-[#800020] mb-4">{service.title}</h2>
                    <p className="text-xl text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="bg-gradient-to-br from-[#5a0016] to-[#800020] rounded-2xl p-8 card-shadow-lg text-white">
                    <h3 className="text-2xl font-bold text-[#FFD700] mb-6">What We Offer</h3>
                    <ul className="space-y-4">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <CheckCircle size={24} className="text-[#FFD700] flex-shrink-0 mt-1" />
                          <span className="text-gray-200 leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 gradient-maroon text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            Contact us today to discuss your project and receive a free quote. Our team is ready to turn your ideas to reality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:507-533-9201"
              className="px-8 py-4 bg-[#FFD700] text-[#800020] font-bold text-lg rounded-lg hover-lift gold-glow transition-all duration-300"
            >
              Call 507-533-9201
            </a>
            <a
              href="mailto:candmgraphic@gmail.com"
              className="px-8 py-4 bg-white text-[#800020] font-bold text-lg rounded-lg hover-lift transition-all duration-300"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
