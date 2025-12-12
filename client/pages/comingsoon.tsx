import { ArrowRight } from "lucide-react";

interface ComingSoonProps {
  title?: string;
  subtitle?: string;
  color?: string;
}

export default function ComingSoonPage({
  title = "Coming Soon",
  subtitle = "We’re working hard to bring you something amazing. Stay tuned for updates!",
  color = "blue",
}: ComingSoonProps) {
  const colorClasses = {
    blue: "from-blue-600 to-blue-800",
    purple: "from-purple-600 to-purple-800",
    green: "from-green-600 to-green-800",
    indigo: "from-indigo-600 to-indigo-800",
  };

  const colorStyle = colorClasses[color as keyof typeof colorClasses] || colorClasses.blue;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className={`bg-gradient-to-r ${colorStyle} text-white py-16 px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-4">{title}</h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto">{subtitle}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white border-2 border-gray-200 rounded-2xl p-12 text-center">
          {/* Illustration */}
          <div className="w-40 h-40 bg-gradient-to-br from-blue-200 to-blue-100 border-4 border-dashed border-blue-300 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <span className="text-6xl">🚧</span>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-4">Page Under Construction</h2>
          <p className="text-gray-600 mb-6">
            This section of our website is currently being developed.
          </p>
          <p className="text-gray-700 mb-8">
            Please check back soon for updates. We promise it will be worth the wait!
          </p>

          <button
            onClick={() => window.history.back()}
            className="mt-4 inline-flex items-center px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all"
          >
            Go Back
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-blue-100 border-t-2 border-blue-200">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Want to Know When It’s Live?</h3>
          <p className="text-gray-700 mb-6">Stay connected with us for announcements and updates.</p>
          <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all">
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
}
