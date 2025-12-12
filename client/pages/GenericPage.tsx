import { ArrowRight } from "lucide-react";

interface GenericPageProps {
  title?: string;
  subtitle?: string;
  color?: string;
}

export default function GenericPage({
  title = "Program Page",
  subtitle = "Edit this page with your content",
  color = "blue",
}: GenericPageProps) {
  const colorClasses = {
    blue: "from-blue-600 to-blue-800",
    purple: "from-purple-600 to-purple-800",
    green: "from-green-600 to-green-800",
    indigo: "from-indigo-600 to-indigo-800",
  };

  const colorStyle =
    colorClasses[color as keyof typeof colorClasses] || colorClasses.blue;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
        className={`bg-gradient-to-r ${colorStyle} text-white py-16 px-4 sm:px-6 lg:px-8`}
      >
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{title}</h1>
          <p className="text-lg text-white/90 max-w-2xl">{subtitle}</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Main Content */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-12 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Edit This Section
            </h2>

            <div className="prose prose-blue max-w-none text-gray-700 space-y-4 mb-8">
              <p>
                [Edit this section with your page content. You can add multiple
                paragraphs, lists, and formatting to describe your program or
                initiative.]
              </p>
              <p>
                [Add as much detail as needed to help visitors understand what
                this page is about.]
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>[Add key point 1]</li>
                <li>[Add key point 2]</li>
                <li>[Add key point 3]</li>
                <li>[Add key point 4]</li>
              </ul>
              <p>
                [Continue with more content, testimonials, or call-to-action
                information]
              </p>
            </div>
          </div>

          {/* Two Column Section */}
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Left Column with Image */}
            <div className="bg-gradient-to-br from-blue-200 to-blue-100 rounded-2xl border-4 border-dashed border-blue-300 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📷</div>
                <p className="text-blue-700 font-bold">Add Image Here</p>
                <p className="text-blue-600 text-sm mt-2">
                  Upload your program/initiative image
                </p>
              </div>
            </div>

            {/* Right Column with Content */}
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                [Add Section Title]
              </h3>
              <div className="prose prose-blue max-w-none text-gray-700 space-y-4">
                <p>[Add section content here]</p>
                <p>[Explain the key aspects of this section]</p>
              </div>
              <button className="mt-6 inline-flex items-center px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all w-fit">
                Learn More
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Three Column Features */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Key Features or Benefits
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all"
                >
                  <div className="text-4xl mb-4">✨</div>
                  <h3 className="font-bold text-lg text-gray-900 mb-3">
                    [Feature Title {item}]
                  </h3>
                  <p className="text-gray-600">
                    [Edit - Describe this feature or benefit in detail]
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200 p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Impact & Statistics
            </h2>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {[
                { number: "[0]", label: "People Reached" },
                { number: "[0]", label: "Programs Delivered" },
                { number: "[0]%", label: "Success Rate" },
                { number: "[0]", label: "Years Active" },
              ].map((stat, index) => (
                <div key={index}>
                  <p className="text-3xl font-bold text-blue-600 mb-2">
                    {stat.number}
                  </p>
                  <p className="text-gray-700 font-semibold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Testimonials
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2].map((testimonial) => (
                <div
                  key={testimonial}
                  className="bg-white border-2 border-gray-200 rounded-xl p-6"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-300 rounded-full flex-shrink-0"></div>
                    <div>
                      <p className="font-bold text-gray-900">
                        [Testimonial {testimonial} - Name]
                      </p>
                      <p className="text-sm text-gray-600">[Title/Role]</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">
                    "[Add testimonial quote about the program or service]"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section
        className={`py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r ${colorStyle} text-white`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-white/90 mb-8 text-lg">
            [Add a motivational message or call-to-action text]
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-gray-900 font-bold rounded-lg hover:bg-gray-100 transition-all">
              Get Started
            </button>
            <button className="px-8 py-4 bg-white/20 text-white font-bold rounded-lg border-2 border-white hover:bg-white/30 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
