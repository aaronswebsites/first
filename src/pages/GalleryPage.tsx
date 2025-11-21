const GalleryPage = () => {

  const images = [
    {
      url: '/Screenshot 2025-11-18 135259.png',
      title: 'Prairie Trail School Logo',
      category: 'Custom Design',
    },
    {
      url: '/Screenshot 2025-11-18 135319.png',
      title: 'Hunt Fish Chase Chicks',
      category: 'Screen Printing',
    },
    {
      url: '/Screenshot 2025-11-18 135346.png',
      title: 'Coyote Creek Outdoors',
      category: 'Logo Design',
    },
    {
      url: '/Screenshot 2025-11-18 135402.png',
      title: 'Spring Valley Living',
      category: 'Embroidery',
    },
    {
      url: '/Screenshot 2025-11-18 135424.png',
      title: 'Custom Apparel Design',
      category: 'Screen Printing',
    },
    {
      url: '/Screenshot 2025-11-18 135439.png',
      title: 'Team Branding',
      category: 'Logo Design',
    },
    {
      url: '/Screenshot 2025-11-18 135452.png',
      title: 'Professional Embroidery',
      category: 'Embroidery',
    },
    {
      url: '/Screenshot 2025-11-18 135529.png',
      title: 'Custom Graphics',
      category: 'Custom Design',
    },
    {
      url: '/Screenshot 2025-11-18 135607.png',
      title: 'Bulldogs Wrestling',
      category: 'Logo Design',
    },
  ];


  return (
    <div className="min-h-screen pt-20">
      <section className="gradient-maroon py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center slide-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow">Our Gallery</h1>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mb-6"></div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl card-shadow fade-in"
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-80 object-contain bg-white"
                />
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-white rounded-2xl p-8 card-shadow-lg max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-[#800020] mb-4">Have a Project in Mind?</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                These are just a few examples of our work. Let us help you create something unique for your team, business, or event.
              </p>
              <a
                href="tel:507-533-9201"
                className="inline-block px-8 py-4 bg-[#800020] text-white font-bold text-lg rounded-lg hover-lift transition-all duration-300"
              >
                Get Started Today
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default GalleryPage;
