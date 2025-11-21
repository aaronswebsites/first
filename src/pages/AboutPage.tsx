import { Users, Award, Heart, Target, Sparkles, TrendingUp } from 'lucide-react';

const AboutPage = () => {
  const values = [
    {
      icon: <Award size={48} />,
      title: 'Quality First',
      description: 'We never compromise on quality. Every project receives the same meticulous attention to detail and commitment to excellence.',
    },
    {
      icon: <Heart size={48} />,
      title: 'Customer Care',
      description: 'Your satisfaction is our priority. We work closely with you to ensure your vision becomes reality.',
    },
    {
      icon: <Users size={48} />,
      title: 'Community Focus',
      description: 'As a local business, we are proud to serve our community and support local teams, schools, and organizations.',
    },
    {
      icon: <Sparkles size={48} />,
      title: 'Creative Excellence',
      description: 'Our team brings creativity and expertise to every project, helping you stand out with unique, professional designs.',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="gradient-maroon py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center slide-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow">About Us</h1>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mb-6"></div>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Learn more about C &amp; M Printing &amp; Embroidery and our commitment to quality, service, and community.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-[#800020] text-center mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 card-shadow hover-lift fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-[#800020] mb-6">{value.icon}</div>
                  <h3 className="text-2xl font-bold text-[#800020] mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="gradient-maroon rounded-2xl p-12 text-white text-center card-shadow-lg">
            <h2 className="text-4xl font-bold mb-6">What Sets Us Apart</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="fade-in">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <h3 className="text-2xl font-bold text-[#FFD700] mb-3">Local Expertise</h3>
                  <p className="text-gray-200 leading-relaxed">
                    We understand the needs of our community and provide personalized service you will not find with online competitors.
                  </p>
                </div>
              </div>
              <div className="fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <h3 className="text-2xl font-bold text-[#FFD700] mb-3">Quick Turnaround</h3>
                  <p className="text-gray-200 leading-relaxed">
                    Most orders are completed within 2 to 3 weeks, and we offer rush services when you need them.
                  </p>
                </div>
              </div>
              <div className="fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <h3 className="text-2xl font-bold text-[#FFD700] mb-3">Quality Guarantee</h3>
                  <p className="text-gray-200 leading-relaxed">
                    We stand behind our work with a commitment to quality that ensures you will love the final product.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="bg-white rounded-2xl p-8 card-shadow-lg max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-[#800020] mb-4">Ready to Work With Us?</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Whether you need custom apparel for your business, team uniforms, or promotional products, we are here to help make it happen.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:507-533-9201"
                  className="px-8 py-4 bg-[#800020] text-white font-bold text-lg rounded-lg hover-lift transition-all duration-300"
                >
                  Call Us Today
                </a>
                <a
                  href="mailto:candmgraphic@gmail.com"
                  className="px-8 py-4 bg-[#FFD700] text-[#800020] font-bold text-lg rounded-lg hover-lift gold-glow transition-all duration-300"
                >
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
