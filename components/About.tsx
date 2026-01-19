export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Us</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Transforming Businesses Through Innovation
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              A2E Digital Private Limited specializes in creating cutting-edge digital solutions 
              that address real-world business challenges. We understand that every business 
              faces unique problems, and we're here to provide tailored solutions that drive 
              growth and efficiency.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Our team of expert developers and strategists work tirelessly to deliver 
              products that not only meet but exceed expectations. With a focus on innovation, 
              reliability, and user experience, we've helped countless businesses streamline 
              their operations and achieve their goals.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">2+</div>
              <div className="text-gray-700">Products Launched</div>
            </div>
            <div className="bg-indigo-50 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">100%</div>
              <div className="text-gray-700">Client Satisfaction</div>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-gray-700">Support Available</div>
            </div>
            <div className="bg-pink-50 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-pink-600 mb-2">∞</div>
              <div className="text-gray-700">Innovation</div>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gray-50 p-8 rounded-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
          <p className="text-lg text-gray-700">
            To empower businesses with intelligent digital solutions that simplify complex 
            processes, reduce operational costs, and drive sustainable growth. We believe 
            in making technology accessible and beneficial for businesses of all sizes.
          </p>
        </div>
      </div>
    </section>
  );
}
