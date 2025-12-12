import { Link } from "react-router-dom";
import { Target, Eye, Heart, Zap } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            About Swaraj Society for Development
          </h1>
          <p className="text-lg text-blue-100 max-w-3xl">
            Empowering growth through innovation, collaboration, and relentless
            commitment to rural society.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="bg-blue-600 h-2"></div>
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <Target className="w-8 h-8 text-blue-600 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">Mission</h3>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Swaraj Society for Development is a professionally managed,
                  non-governmental organization with a vision to create avenues
                  where all sections of the Society get an opportunity to
                  realize their potential.
                </p>
                <p className="text-blue-600 font-semibold">
                  Empowering youth and the underprivileged to gainful economic
                  activities
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="bg-green-600 h-2"></div>
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <Eye className="w-8 h-8 text-green-600 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">Vision</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  A society where everyone gets the opportunity to realize their
                  potential.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="bg-purple-600 h-2"></div>
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <Heart className="w-8 h-8 text-purple-600 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">Values</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Empowering marginalized groups through education, skills, and
                  community for economic engagement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Strategy Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Our Strategy
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Industry-Based Skills Training",
                description:
                  "Train youth and impart them industry-based knowledge and skills required for employment and community development",
              },
              {
                title: "Rural Development Focus",
                description:
                  "Train youth and develop their aptitude for working in rural areas and participating in rural development projects",
              },
              {
                title: "Comprehensive Community Development",
                description:
                  "Conduct community development activities on various thematic areas – skill development (technical & vocational), education, health, women empowerment, and rural development",
              },
              {
                title: "Quality Educational Centers",
                description:
                  "Establish and run educational centers to provide technical and non-technical skills training in conformity with government frameworks and regulations",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-lg border-l-4 border-blue-600 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Our History
          </h2>
          <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-blue-600">
            <p className="text-gray-700 leading-relaxed mb-6 italic">
              "History is not just a record of the past; it is a map for
              navigating the complexities of the present and a compass for
              charting the course of the future."
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Swaraj Society for Development was established in{" "}
              <span className="font-semibold">2015</span> as the Gayatri Kamal
              Welfare Society. The organization underwent major transformations
              in <span className="font-semibold">2022</span>, restructuring its
              operations and expanding its impact across multiple sectors of
              community development.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Since its inception, the organization has been instrumental in
              creating opportunities for youth empowerment, skill development,
              and sustainable community development across rural and urban
              areas.
            </p>
          </div>
        </div>
      </section>

      {/* Guiding Principles Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Guiding Principles
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: "🎯",
                title: "Accountability",
                description: "Transparent and responsible operations",
              },
              {
                icon: "🤝",
                title: "Collaboration",
                description: "Working together with stakeholders",
              },
              {
                icon: "💡",
                title: "Innovation",
                description: "Continuous improvement and adaptation",
              },
              {
                icon: "🌱",
                title: "Sustainability",
                description: "Long-term community development",
              },
            ].map((principle, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-3">{principle.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {principle.title}
                </h3>
                <p className="text-sm text-gray-700">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
          <p className="text-lg text-blue-100 mb-8">
            Be part of a movement that's transforming lives and building
            stronger communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors"
            >
              Get Involved
            </Link>
            <Link
              to="/our-training-programs"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Explore Programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
