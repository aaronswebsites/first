import { FileText, AlertCircle } from 'lucide-react';

const PolicyPage = () => {
  const policies = [
    {
      title: 'Terms',
      content: 'Payment due upon receipt. We accept Cash, Check or Debit/Credit Cards. Cards are assessed a fee.',
    },
    {
      title: 'Out of Stock Items',
      content: 'As hard as we try, sometimes vendor items are out of stock. We will contact you as soon as we are aware so a decision can be made to replace the item(s) or to wait until the item is back in stock.',
    },
    {
      title: 'Customized Items',
      content: 'Items that are customized are non returnable.',
    },
    {
      title: 'Personal Apparel',
      content: 'You are more than welcome to bring in your own personal apparel to be decorated, however, we are not responsible for items that may have a special coating that prohibits heat transfers from sticking. We try our best to guide the customer if a piece of apparel would be better off embroidered.',
    },
    {
      title: 'Cancellations',
      content: 'No cancellations will be accepted once production has begun.',
    },
    {
      title: 'Returns',
      content: 'Unless items are misprinted by C&M, no returns are accepted.',
    },
    {
      title: 'Sizes',
      content: 'C&M is not responsible for the purchase of incorrectly sized garments. Each garment has a size chart associated with it on the vendor site.',
    },
    {
      title: 'Turnaround',
      content: 'Our current turnaround time is 2 to 3 weeks after the order is placed or the online store has closed. If your item is being shipped, please allow additional time as shipping delays happen all the time, especially during the holiday season.',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="gradient-maroon py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center slide-up">
          <FileText size={64} className="mx-auto text-[#FFD700] mb-6" />
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow">Terms &amp; Policies</h1>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mb-6"></div>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Please review our terms and policies to ensure a smooth and successful experience with C &amp; M Printing &amp; Embroidery.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {policies.map((policy, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 card-shadow hover-lift fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <h2 className="text-2xl font-bold text-[#800020] mb-4 flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[#FFD700] rounded-full"></div>
                  <span>{policy.title}</span>
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg pl-5">{policy.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 gradient-maroon rounded-2xl p-8 text-white card-shadow-lg">
            <h2 className="text-3xl font-bold text-[#FFD700] mb-6">Questions About Our Policies?</h2>
            <p className="text-gray-200 mb-6 leading-relaxed text-lg">
              If you have any questions about our terms and policies, or need clarification on any item, please do not hesitate to contact us. We are here to help ensure you have a great experience with C &amp; M Printing &amp; Embroidery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:507-533-9201"
                className="px-8 py-4 bg-[#FFD700] text-[#800020] font-bold text-lg rounded-lg hover-lift gold-glow transition-all duration-300 text-center"
              >
                Call 507-533-9201
              </a>
              <a
                href="mailto:candmgraphic@gmail.com"
                className="px-8 py-4 bg-white text-[#800020] font-bold text-lg rounded-lg hover-lift transition-all duration-300 text-center"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PolicyPage;
