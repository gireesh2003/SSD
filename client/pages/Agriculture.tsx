import { ArrowRight, Leaf, Droplets, Sun, Sprout } from "lucide-react";
import { Link } from "react-router-dom";

export default function Agriculture() {
  const programs = [
    {
      title: "Sustainable Farming Techniques",
      icon: "🌾",
      description:
        "Learn modern, sustainable farming methods that improve yield while protecting the environment",
    },
    {
      title: "Crop Management",
      icon: "🥬",
      description:
        "Expert guidance on crop selection, cultivation, pest control, and harvest optimization",
    },
    {
      title: "Soil Conservation",
      icon: "🌍",
      description:
        "Advanced soil management practices to maintain fertility and prevent degradation",
    },
    {
      title: "Water Management",
      icon: "💧",
      description:
        "Efficient irrigation and water harvesting techniques for sustainable agriculture",
    },
    {
      title: "Organic Farming",
      icon: "🍃",
      description:
        "Training in organic certification and sustainable organic farming practices",
    },
    {
      title: "Market & Business Skills",
      icon: "📊",
      description:
        "Financial planning, market access, and agricultural entrepreneurship training",
    },
  ];

  const benefits = [
    {
      icon: Leaf,
      title: "Sustainable Practices",
      desc: "Environment-friendly farming methods",
    },
    {
      icon: Droplets,
      title: "Water Efficiency",
      desc: "Smart irrigation and conservation",
    },
    {
      icon: Sun,
      title: "Increased Yield",
      desc: "Better crop productivity and profitability",
    },
    {
      icon: Sprout,
      title: "Soil Health",
      desc: "Long-term soil fertility management",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Agricultural Training & Development
          </h1>
          <p className="text-lg text-green-100 max-w-2xl">
            Empowering farmers with modern techniques, sustainable practices, and
            agricultural entrepreneurship skills
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="bg-gradient-to-br from-green-200 to-green-100 rounded-2xl border-4 border-dashed border-green-300 h-96 flex items-center justify-center overflow-hidden group hover-glow">
              {/* Image will be placed here */}
              <div className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="text-center relative z-10">
                <div className="text-6xl mb-4 animate-scale-in">🚜</div>
                <p className="text-green-700 font-bold animate-fade-in" style={{ animationDelay: "0.2s" }}>Agricultural Training</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Transforming Agriculture Through Knowledge
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                Our agricultural training programs are designed to empower farmers and
                rural communities with sustainable farming techniques, modern technology,
                and business acumen to enhance productivity and livelihoods.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                We focus on combining traditional agricultural wisdom with contemporary
                scientific approaches to create a sustainable future for farming
                communities.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-bold rounded-xl hover:shadow-xl transition-all transform hover:scale-105"
              >
                Enroll in Agricultural Training
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-green-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Training Modules
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-green-400 hover:shadow-xl transition-all"
              >
                <div className="text-5xl mb-4">{program.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {program.title}
                </h3>
                <p className="text-gray-600">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Program Benefits
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border-2 border-green-200 hover:shadow-lg transition-all text-center group animate-fade-in-up hover-glow"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className="w-12 h-12 text-green-600 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 animate-subtle-bounce" style={{ animationDelay: `${index * 0.3}s` }} />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Course Details */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-green-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
            Course Highlights
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border-2 border-green-200 group hover:shadow-xl transition-all hover-lift animate-fade-in-up">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2 group-hover:text-green-600 transition-colors duration-300">
                <span className="text-2xl animate-subtle-bounce">📚</span> Duration & Format
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>4 to 12-week intensive courses</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Hands-on field training sessions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Theory and practical demonstrations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Small batch groups for personalized attention</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-2xl border-2 border-green-200 group hover:shadow-xl transition-all hover-lift animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2 group-hover:text-green-600 transition-colors duration-300">
                <span className="text-2xl animate-subtle-bounce">🎯</span> Outcomes
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Industry-recognized certifications</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Technical competency in modern farming</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Business planning and entrepreneurship skills</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Network with farming communities and partners</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-800"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-20 -mb-20"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10 text-white">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Transform Your Farming?
          </h2>
          <p className="text-xl text-green-100 mb-10 leading-relaxed">
            Join our agricultural training program and gain the knowledge and skills
            to improve your farm's productivity and sustainability.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-10 py-4 bg-white text-green-600 font-bold rounded-xl hover:bg-green-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Get Started
            </Link>
            <a
              href="tel:+91-1234567890"
              className="px-10 py-4 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
