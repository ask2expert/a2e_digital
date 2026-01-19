'use client';

import Image from 'next/image';

export default function Products() {
  const products = [
    {
      name: 'ExpiryEdge',
      tagline: 'Never Miss Another License',
      description: 'Stop losing money to missed renewals, expired licenses, and forgotten deadlines. ExpiryEdge automatically tracks everything that expires and alerts you before it\'s too late.',
      website: 'https://expiryedge.com',
      logo: '/expiryedge_logo_icon.svg',
      features: [
        'Automated expiration reminders for licenses, certifications, contracts',
        'Smart notifications via Email, SMS, WhatsApp, or Slack',
        'Centralized dashboard for all expiration dates',
        'Perfect for compliance and audit readiness',
        'Track business licenses, insurance, permits, and more'
      ],
      color: 'blue'
    },
    {
      name: 'PricingForge',
      tagline: 'Master Your Unit Economics',
      description: 'Finally know if you\'re making or losing money on each product. PricingForge helps you calculate true costs, optimize margins, and maximize profitability with data-driven pricing decisions.',
      website: 'https://pricingforge.com',
      logo: '/pricingfore_logo.svg',
      features: [
        'Calculate true product costs and profit margins instantly',
        'Test pricing scenarios before committing',
        'Track materials, labor, and overhead costs',
        'Discover which products are most profitable',
        'Make confident pricing decisions based on real data'
      ],
      color: 'indigo'
    }
  ];

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Products</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Innovative solutions designed to solve real business challenges
          </p>
        </div>

        <div className="space-y-16">
          {products.map((product, index) => (
            <div
              key={product.name}
              className={`bg-white rounded-2xl shadow-xl overflow-hidden ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex flex-col md:flex`}
            >
              <div className={`md:w-1/2 p-12 flex flex-col justify-center ${
                product.color === 'blue' ? 'bg-gradient-to-br from-blue-50 to-blue-100' : 'bg-gradient-to-br from-indigo-50 to-purple-100'
              }`}>
                <div className="mb-6">
                  {/* Product Logo */}
                  <div className="mb-6 flex items-center gap-4">
                    <div className="bg-white p-4 rounded-lg shadow-md">
                      <img 
                        src={product.logo} 
                        alt={`${product.name} logo`}
                        className="h-12 w-auto"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                    <h3 className={`text-4xl font-bold ${
                      product.color === 'blue' ? 'text-blue-600' : 'text-indigo-600'
                    }`}>
                      {product.name}
                    </h3>
                  </div>
                  
                  <p className="text-xl font-semibold text-gray-800 mb-4">
                    {product.tagline}
                  </p>
                  <p className="text-gray-700 text-lg mb-6">
                    {product.description}
                  </p>
                </div>
                
                <a
                  href={product.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center px-6 py-3 rounded-lg font-semibold transition ${
                    product.color === 'blue'
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  Visit {product.name}
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>

              <div className="md:w-1/2 p-12 flex flex-col justify-center">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h4>
                <ul className="space-y-4">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <svg
                        className={`w-6 h-6 mr-3 flex-shrink-0 ${
                          product.color === 'blue' ? 'text-blue-600' : 'text-indigo-600'
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h3>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join hundreds of businesses already using our solutions to streamline operations and boost productivity.
            </p>
            <a
              href="#contact"
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition font-semibold"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
