import { ArrowRight, Zap, Leaf, Wrench, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function SEEP() {
  const programs = [
    {
      id: 1,
      icon: "🏗️",
      title: "Heavy Equipment Training",
      subtitle: "Backhoe Loader Operator",
      desc: "Professional training for operating and maintaining heavy construction equipment",
      features: [
        "Certified operator training (3-6 months)",
        "Hands-on practical sessions",
        "Equipment safety protocols",
        "Job placement support",
        "200+ successfully trained professionals",
      ],
      gradient: "from-blue-500 to-blue-700",
      link: "/backhoe-loader",
      stats: "200+ Trained",
    },
    {
      id: 2,
      icon: "🚜",
      title: "Agricultural Training",
      subtitle: "Sustainable Farming & Development",
      desc: "Comprehensive training in modern farming, crop management, and sustainable agricultural practices",
      features: [
        "Modern farming techniques",
        "Soil & water management",
        "Organic farming certification",
        "Agricultural entrepreneurship",
        "Market-linked training programs",
      ],
      gradient: "from-green-500 to-emerald-700",
      link: "/agriculture",
      stats: "Transforming Farms",
    },
    {
      id: 3,
      icon: "🔧",
      title: "Advanced Technical Training",
      subtitle: "Equipment Mechanics & Specialized Skills",
      desc: "Advanced training in heavy equipment mechanics and specialized technical skills for diverse industries",
      features: [
        "Excavator operation & maintenance",
        "Equipment mechanics fundamentals",
        "Diagnostic & repair skills",
        "Industry certifications",
        "Career advancement opportunities",
      ],
      gradient: "from-slate-600 to-gray-800",
      link: "/equipment-mechanic",
      stats: "Coming Soon",
    },
    {
      id: 4,
      icon: "🌱",
      title: "Community Development",
      subtitle: "Sustainable Economic Growth",
      desc: "Programs focused on strengthening communities through skills, enterprise development, and sustainable livelihoods",
      features: [
        "Community empowerment initiatives",
        "Skills for Industry partnerships",
        "Micro-enterprise development",
        "Local employment generation",
        "50+ communities impacted",
      ],
      gradient: "from-teal-500 to-blue-600",
      link: "/seep",
      stats: "50+ Communities",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-600 via-blue-600 to-blue-800 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-20 -mt-20 animate-float" style={{ animationDelay: "0s" }}></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-20 -mb-20 animate-float" style={{ animationDelay: "2s" }}></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl sm:text-6xl font-bold mb-4 leading-tight">
              SEEP Program
            </h1>
            <p className="text-2xl text-green-100 mb-6 font-semibold">
              Skills for Employment and Empowerment
            </p>
            <p className="text-lg text-green-50 max-w-3xl mx-auto leading-relaxed">
              A comprehensive initiative dedicated to transforming lives through
              professional training, skill development, and sustainable community
              empowerment across multiple sectors
            </p>
          </div>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              What is SEEP?
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              SEEP is our unified framework that brings together four complementary
              training and development programs to create sustainable economic
              opportunities and community growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6 animate-slide-in-left">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="text-3xl">🎯</span> Our Mission
                </h3>
                <p className="text-lg text-gray-700">
                  Empower individuals and communities by providing world-class skills
                  training, employment opportunities, and sustainable development
                  initiatives that create lasting positive change.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="text-3xl">💡</span> Our Approach
                </h3>
                <p className="text-lg text-gray-700">
                  We combine industry-recognized certifications, practical hands-on
                  training, and job placement support to ensure our graduates become
                  highly sought-after professionals in their respective fields.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="text-3xl">🌟</span> Our Impact
                </h3>
                <p className="text-lg text-gray-700">
                  With 50,000+ students trained, 95% placement success rate, and
                  25+ years of experience, SEEP programs have transformed lives
                  across multiple sectors and communities.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-200 via-blue-200 to-blue-300 rounded-3xl border-4 border-dashed border-green-400 h-96 flex items-center justify-center overflow-hidden group hover-glow">
              {/* Image will be placed here */}
              <div className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="text-center relative z-10">
                <div className="text-8xl mb-4 animate-scale-in" style={{ animationDelay: "0.2s" }}>🌍</div>
                <p className="text-blue-900 font-bold text-xl animate-fade-in" style={{ animationDelay: "0.4s" }}>SEEP Program</p>
                <p className="text-blue-800 text-sm mt-2 animate-fade-in" style={{ animationDelay: "0.6s" }}>
                  Transforming communities
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-green-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Our Four Core Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Integrated training modules designed to create diverse career
              pathways and community impact
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <Link
                key={program.id}
                to={program.link}
                className="group relative overflow-hidden rounded-3xl transform transition-all duration-500 hover:scale-105 hover-lift animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${program.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                ></div>
                <div className="relative bg-white border-2 border-gray-200 group-hover:border-transparent rounded-3xl p-8 h-full flex flex-col transition-all duration-300 shadow-lg group-hover:shadow-2xl">
                  <div className="text-7xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {program.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-1 group-hover:text-white transition-colors duration-300">
                    {program.title}
                  </h3>
                  <p className="text-sm text-blue-600 font-semibold mb-3 group-hover:text-blue-100 transition-colors duration-300">
                    {program.subtitle}
                  </p>
                  <p className="text-gray-700 mb-6 flex-grow group-hover:text-white/90 transition-colors duration-300">
                    {program.desc}
                  </p>

                  {/* Features List */}
                  <div className="mb-6">
                    <ul className="space-y-2">
                      {program.features.slice(0, 3).map((feature, idx) => (
                        <li
                          key={idx}
                          className="text-sm text-gray-600 group-hover:text-white/80 transition-colors duration-300 flex items-start gap-2"
                        >
                          <span className="text-green-600 group-hover:text-green-200 font-bold mt-0.5">
                            ✓
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 group-hover:border-white/20">
                    <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 text-xs font-bold rounded-full group-hover:bg-white/20 group-hover:text-white transition-all">
                      {program.stats}
                    </span>
                    <ArrowRight className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors transform group-hover:translate-x-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Key Outcomes */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center animate-fade-in">
            Program Benefits & Outcomes
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: "🎓",
                title: "Industry Certification",
                desc: "Recognized credentials that employers value",
              },
              {
                icon: "🚀",
                title: "Career Advancement",
                desc: "Direct placement and career support",
              },
              {
                icon: "💼",
                title: "Job Placement",
                desc: "95% placement success rate across programs",
              },
              {
                icon: "🌟",
                title: "Skill Excellence",
                desc: "Comprehensive technical and soft skills",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-2xl border-2 border-green-200 hover:border-green-400 hover:shadow-xl transition-all text-center group animate-fade-in-up hover-glow"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300 animate-subtle-bounce" style={{ animationDelay: `${index * 0.3}s` }}>
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600 via-blue-600 to-blue-800"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-20 -mb-20"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold text-white mb-12 text-center animate-fade-in">
            Our Impact by Numbers
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "50K+", label: "Lives Transformed", icon: "👥" },
              { number: "500+", label: "Training Programs", icon: "📚" },
              { number: "95%", label: "Placement Success", icon: "🎯" },
              { number: "25+", label: "Years of Service", icon: "⭐" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center text-white group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-6xl mb-3 group-hover:scale-125 transition-transform duration-300">
                  {stat.icon}
                </div>
                <p className="text-5xl font-bold mb-2 group-hover:text-green-200 transition-colors duration-300">
                  {stat.number}
                </p>
                <p className="text-white/80 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center animate-fade-in">
            Success Stories from SEEP Graduates
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Raj Kumar",
                program: "Heavy Equipment Training",
                story:
                  "Transformed from agriculture to heavy equipment operations, now earning 3x his previous income with job security",
              },
              {
                name: "Priya Sharma",
                program: "Agricultural Training",
                story:
                  "Applied modern farming techniques to double her farm productivity and became a mentor in her village",
              },
              {
                name: "Vikram Singh",
                program: "Community Development",
                story:
                  "Started a successful enterprise creating local employment for 20+ people in his community",
              },
            ].map((story, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-green-50 to-white rounded-2xl border-2 border-green-200 overflow-hidden hover:shadow-xl transition-all group animate-fade-in-up hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-gradient-to-r from-green-500 to-blue-600 h-32 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <div className="text-6xl animate-subtle-bounce">✨</div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-gray-900 mb-1">
                    {story.name}
                  </h3>
                  <p className="text-sm text-green-600 font-semibold mb-4">
                    {story.program}
                  </p>
                  <p className="text-gray-700 leading-relaxed italic">
                    "{story.story}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 animate-fade-in">
            Join SEEP Today
          </h2>
          <p className="text-xl text-gray-700 mb-10 animate-fade-in-delay">
            Choose your path, develop your skills, and transform your future with
            our comprehensive SEEP programs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-10 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white font-bold rounded-xl hover:shadow-xl transition-all transform hover:scale-105 group"
            >
              <span className="flex items-center justify-center gap-2">
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <a
              href="tel:+91-1234567890"
              className="px-10 py-4 bg-white text-green-600 font-bold rounded-xl border-2 border-green-600 hover:bg-green-50 transition-all transform hover:scale-105"
            >
              Call Us for Inquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
