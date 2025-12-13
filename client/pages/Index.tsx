import { Link } from "react-router-dom";
import {
  ArrowRight,
  Star,
  Users,
  Target,
  Zap,
  Award,
  TrendingUp,
  Book,
  GraduationCap,
} from "lucide-react";
import ImageCarousel from "@/components/ImageCarousel";

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      {/* Trusted Banner */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-8 flex-wrap text-sm font-semibold">
          <div className="flex items-center gap-2 animate-slide-in-left" style={{ animationDelay: "0s" }}>
            <Star className="w-4 h-4 text-amber-300 animate-pulse" />
            Trusted by 50,000+ Students
          </div>
          <div className="flex items-center gap-2 animate-slide-in-left" style={{ animationDelay: "0.1s" }}>
            <Star className="w-4 h-4 text-amber-300 animate-pulse" style={{ animationDelay: "0.5s" }} />
            25+ Years Experience
          </div>
          <div className="flex items-center gap-2 animate-slide-in-left" style={{ animationDelay: "0.2s" }}>
            <Star className="w-4 h-4 text-amber-300 animate-pulse" style={{ animationDelay: "1s" }} />
            100% Job Placement Support
          </div>
        </div>
      </section>

      {/* Hero with Carousel */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-12 overflow-hidden">
        <div className="max-w-7xl mx-auto animate-fade-in">
          <ImageCarousel
            autoPlay={true}
            autoPlayInterval={6000}
            showDots={true}
            height="h-96"
          />
        </div>
      </section>

      {/* Main Value Prop */}
      <section className="relative -mt-20 px-4 sm:px-6 lg:px-8 pb-20 z-10">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl border-4 border-gradient-to-r from-blue-200 to-amber-200 p-10 sm:p-14 animate-fade-in-up group hover:shadow-3xl transition-all duration-500 hover-lift">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 leading-tight text-center group-hover:text-blue-700 transition-colors duration-300">
              Empowering Communities, Building Sustainable Futures
            </h1>
            <p className="text-lg text-gray-700 text-center mb-10 max-w-3xl mx-auto group-hover:text-gray-900 transition-colors duration-300">
              At Swaraj Society for Development, we believe every individual deserves the opportunity to thrive. Through skills training, agricultural development, community partnerships, and sustainable initiatives, we transform lives and create lasting positive change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl hover-scale group/btn"
              >
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-10 py-4 bg-white text-blue-600 font-bold rounded-xl border-2 border-blue-600 hover:bg-blue-50 transition-all hover-scale group/btn"
              >
                Learn About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 via-white to-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "50K+", label: "Lives Transformed", icon: "👥" },
              { number: "500+", label: "Training Programs", icon: "📚" },
              { number: "95%", label: "Placement Success", icon: "🎯" },
              { number: "25+", label: "Years Active", icon: "⭐" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-8 bg-white rounded-2xl border-2 border-gray-100 hover:border-blue-400 hover:shadow-xl transition-all group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform animate-subtle-bounce" style={{ animationDelay: `${index * 0.3}s` }}>
                  {stat.icon}
                </div>
                <p className="text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </p>
                <p className="text-gray-700 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs - SEEP Card */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-blue-50 opacity-50"></div>
        <div className="absolute top-10 right-0 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 animate-fade-in">
              Our Comprehensive Program
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-delay">
              The SEEP (Skills for Employment and Empowerment Program) unites all our core training initiatives under one transformative umbrella
            </p>
          </div>

          <Link
            to="/seep"
            className="group relative overflow-hidden rounded-3xl block h-full transform transition-all duration-500 hover:scale-105 hover-lift"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500 via-blue-600 to-blue-800 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative bg-white border-3 border-green-200 group-hover:border-transparent rounded-3xl p-12 sm:p-16 flex flex-col items-center text-center shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:glow-pulse">
              <div className="text-8xl mb-8 animate-subtle-bounce hover-glow">🌍</div>
              <h3 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 group-hover:text-white transition-colors duration-300">
                SEEP Program
              </h3>
              <p className="text-xl text-gray-700 group-hover:text-white/90 transition-colors duration-300 mb-8 leading-relaxed max-w-2xl">
                Skills for Employment and Empowerment Program - A comprehensive initiative encompassing Heavy Equipment Training, Agricultural Development, Advanced Technical Training, and Community Empowerment
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full mb-8">
                <span className="inline-block px-6 py-3 bg-gradient-to-r from-green-100 to-blue-100 text-green-700 text-sm font-bold rounded-full group-hover:bg-white/20 group-hover:text-white transition-all">
                  🎯 4 Training Modules
                </span>
                <span className="inline-block px-6 py-3 bg-gradient-to-r from-green-100 to-blue-100 text-green-700 text-sm font-bold rounded-full group-hover:bg-white/20 group-hover:text-white transition-all">
                  🚀 Career Focused
                </span>
                <span className="inline-block px-6 py-3 bg-gradient-to-r from-green-100 to-blue-100 text-green-700 text-sm font-bold rounded-full group-hover:bg-white/20 group-hover:text-white transition-all">
                  ✨ Verified Outcomes
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 text-green-600 group-hover:text-white transition-colors duration-300">
                <span className="font-bold text-lg">Explore All Programs</span>
                <ArrowRight className="w-6 h-6 transform group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </div>
          </Link>
        </div>
      </section>


      {/* Why Choose Us */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 animate-fade-in">
              Why Choose Swaraj?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-delay">
              What sets us apart in skill development and career transformation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Certified Programs",
                desc: "Industry-recognized certifications",
              },
              {
                icon: Users,
                title: "Expert Trainers",
                desc: "Experienced professionals teaching",
              },
              {
                icon: Target,
                title: "Job Placement",
                desc: "95% placement success rate",
              },
              {
                icon: TrendingUp,
                title: "Career Growth",
                desc: "Long-term career support",
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-blue-400 hover:shadow-xl transition-all text-center group animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className="w-12 h-12 text-blue-600 mx-auto mb-4 group-hover:scale-125 transition-transform duration-300" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 animate-fade-in">
              Success Stories That Inspire
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-delay">
              Hear from graduates who transformed their lives
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((story) => (
              <div
                key={story}
                className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border-2 border-blue-200 hover:shadow-xl transition-all group animate-fade-in-up"
                style={{ animationDelay: `${(story - 1) * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-amber-400 text-amber-400 group-hover:scale-110 transition-transform duration-300"
                      style={{ transitionDelay: `${i * 50}ms` }}
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic leading-relaxed">
                  "The training was exceptional. I got a good job within 2
                  months of completing the program. My life has completely
                  changed."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full group-hover:scale-110 transition-transform duration-300"></div>
                  <div>
                    <p className="font-bold text-gray-900">
                      [Graduate {story}]
                    </p>
                    <p className="text-sm text-gray-600">
                      Program Graduate 202[X]
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/testimonials"
              className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all transform hover:scale-105 group"
            >
              Read More Stories
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 animate-fade-in">
              Our Work in Action
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-delay">
              See the training programs and community initiatives we're leading
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-gradient-to-br from-blue-200 to-blue-100 rounded-xl border-2 border-dashed border-blue-300 h-48 flex items-center justify-center hover:shadow-lg transition-all group animate-fade-in-up overflow-hidden hover-glow"
                style={{ animationDelay: `${(item - 1) * 100}ms` }}
              >
                {/* Image will be placed here */}
                <div className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="text-center group-hover:scale-110 transition-transform duration-300 relative z-10">
                  <div className="text-4xl mb-2 animate-subtle-bounce">📸</div>
                  <p className="text-blue-700 font-semibold text-sm">
                    Gallery {item}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-xl hover:shadow-xl transition-all transform hover:scale-105 group"
            >
              Explore Full Gallery
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-20 -mt-20 animate-float" style={{ animationDelay: "0s" }}></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-20 -mb-20 animate-float" style={{ animationDelay: "2s" }}></div>

        <div className="max-w-4xl mx-auto text-center relative z-10 text-white">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 animate-fade-in">
            Ready to Change Your Life?
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed animate-fade-in-delay">
            Join thousands of graduates who have transformed their careers and
            lives through our training programs. Your success is our mission.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-10 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 group"
            >
              <span className="flex items-center justify-center gap-2">
                Get Started Today
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link
              to="/seep"
              className="px-10 py-4 bg-amber-500 text-white font-bold rounded-xl hover:bg-amber-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 group"
            >
              <span className="flex items-center justify-center gap-2">
                Explore SEEP
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center text-white font-bold">
                  S
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-none">
                    SWARAJ
                  </p>
                  <p className="text-xs text-gray-400 leading-none">
                    FOR DEVELOPMENT
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-400">
                Empowering communities through skills and sustainable
                development.
              </p>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Programs</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/backhoe-loader"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Training Programs
                  </Link>
                </li>
                <li>
                  <Link
                    to="/seep"
                    className="hover:text-blue-400 transition-colors"
                  >
                    SEEP
                  </Link>
                </li>
                <li>
                  <Link
                    to="/skills-for-industry"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Skills for Industry
                  </Link>
                </li>
                <li>
                  <Link
                    to="/scholarship"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Scholarships
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Organization</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/about"
                    className="hover:text-blue-400 transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/our-team"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link
                    to="/locations"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Locations
                  </Link>
                </li>
                <li>
                  <Link
                    to="/chairmans-message"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Chairman's Message
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Connect</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/gallery"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link
                    to="/testimonials"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Testimonials
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/our-partners"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Partners
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8">
            <p className="text-center text-sm text-gray-400">
              &copy; 2024 Swaraj Society for Development. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
