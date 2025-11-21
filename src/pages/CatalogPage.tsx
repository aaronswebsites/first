import { Briefcase, Heart, Leaf, Hammer, Shirt, Mountain, ExternalLink } from 'lucide-react';

const CatalogPage = () => {
  const categories = [
    {
      icon: <Briefcase size={48} />,
      title: 'Working Wardrobe',
      description: 'Professional attire that combines style and functionality for the modern workplace.',
      items: ['Dress shirts', 'Blouses', 'Slacks', 'Skirts', 'Blazers'],
      link: 'https://viewer.zoomcatalog.com/your-working-wardrobe-2025/page/1',
    },
    {
      icon: <Heart size={48} />,
      title: 'Healthcare Apparel',
      description: 'Comfortable, durable uniforms designed specifically for healthcare professionals.',
      items: ['Scrubs', 'Lab coats', 'Medical jackets', 'Nursing uniforms', 'Footwear'],
      link: 'https://viewer.zoomcats.com/fc-2025-healthcare/page/1',
    },
    {
      icon: <Leaf size={48} />,
      title: 'Fall Collection',
      description: 'Stay warm and stylish with our seasonal collection of autumn essentials.',
      items: ['Jackets', 'Sweaters', 'Vests', 'Long sleeves', 'Outerwear'],
      link: 'https://viewer.zoomcatalog.com/new-arrivals-fall-2025',
    },
    {
      icon: <Hammer size={48} />,
      title: 'Carhartt Products',
      description: 'Rugged, dependable workwear built to withstand the toughest conditions.',
      items: ['Work pants', 'Jackets', 'Overalls', 'Hoodies', 'Accessories'],
      link: 'https://viewer.zoomcatalog.com/carhartt-full-line-product-guide-2025',
    },
    {
      icon: <Shirt size={48} />,
      title: 'Essentials Line',
      description: 'Everyday basics and wardrobe staples for any occasion.',
      items: ['T-shirts', 'Polo shirts', 'Sweatshirts', 'Caps', 'Accessories'],
      link: 'https://viewer.zoomcatalog.com/essentials-2026',
    },
    {
      icon: <Mountain size={48} />,
      title: 'North Face Items',
      description: 'Premium outdoor apparel and gear from The North Face collection.',
      items: ['Jackets', 'Fleece', 'Vests', 'Backpacks', 'Accessories'],
      link: 'https://viewer.zoomcatalog.com/the-north-face-2025',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="gradient-maroon py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center slide-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow">Product Catalog</h1>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mb-6"></div>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Browse our extensive catalog of quality apparel and products. From professional workwear to casual essentials, we have everything you need.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden card-shadow-lg hover-lift fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="gradient-maroon p-8">
                  <div className="text-[#FFD700] mb-4">{category.icon}</div>
                  <h2 className="text-3xl font-bold text-white mb-3">{category.title}</h2>
                  <p className="text-gray-200 leading-relaxed">{category.description}</p>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-[#800020] mb-4">Featured Products</h3>
                  <ul className="space-y-2 mb-6">
                    {category.items.map((item, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-[#FFD700] rounded-full"></div>
                        <span className="text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={category.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#800020] text-white font-semibold rounded-lg hover:bg-[#5a0016] transition-all duration-300 hover-lift"
                  >
                    View Catalog
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <div className="gradient-maroon rounded-2xl p-12 text-white text-center card-shadow-lg">
              <h2 className="text-4xl font-bold mb-6">Need Help Finding the Right Product?</h2>
              <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
                Our team is here to help you find the perfect apparel for your needs. We can customize any item with your logo, design, or text.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:507-533-9201"
                  className="px-8 py-4 bg-[#FFD700] text-[#800020] font-bold text-lg rounded-lg hover-lift gold-glow transition-all duration-300"
                >
                  Call for Consultation
                </a>
                <a
                  href="mailto:candmgraphic@gmail.com"
                  className="px-8 py-4 bg-white text-[#800020] font-bold text-lg rounded-lg hover-lift transition-all duration-300"
                >
                  Email Your Request
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-white rounded-2xl p-8 card-shadow max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-[#800020] mb-4">Customization Options</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-600">
              <div>
                <h4 className="font-bold text-[#800020] mb-2">Decoration Methods</h4>
                <ul className="space-y-1">
                  <li>• Screen Printing</li>
                  <li>• Embroidery</li>
                  <li>• Sublimation</li>
                  <li>• Heat Transfer</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-[#800020] mb-2">We Can Add</h4>
                <ul className="space-y-1">
                  <li>• Company logos</li>
                  <li>• Team names and numbers</li>
                  <li>• Custom designs</li>
                  <li>• Text and slogans</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CatalogPage;
