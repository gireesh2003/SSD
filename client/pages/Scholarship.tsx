import {
  Award,
  Users,
  DollarSign,
  CheckCircle,
  GraduationCap,
  Lightbulb,
} from "lucide-react";

export default function Scholarship() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-600 via-blue-600 to-blue-800 text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-20 -mb-20"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <GraduationCap className="w-12 h-12 text-amber-300" />
            <span className="px-4 py-2 bg-white/20 text-white text-sm font-bold rounded-full backdrop-blur-sm">
              Educational Support
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
            Scholarship Program
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mb-8">
            Making quality training accessible to everyone regardless of
            financial circumstances
          </p>
          <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
            Apply for Scholarship
          </button>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: "🎓", number: "5,000+", label: "Students Supported" },
              { icon: "💰", number: "[Amount]", label: "Scholarships Awarded" },
              { icon: "📚", number: "100%", label: "Full Tuition Coverage" },
              { icon: "👥", number: "[0]", label: "Active Scholars" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-blue-50 to-amber-50 rounded-lg border-2 border-blue-200"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <p className="text-3xl font-bold text-blue-600 mb-1">
                  {stat.number}
                </p>
                <p className="text-gray-700 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            About Our Scholarship Program
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Content */}
            <div className="space-y-6">
              <div className="prose prose-blue max-w-none text-gray-700 space-y-4">
                <p>
                  [Edit - Our scholarship program is designed to remove
                  financial barriers to quality training and skill development.
                  We believe talent should never be limited by economic
                  circumstances.]
                </p>
                <p>
                  [Edit - Through strategic partnerships and donor support, we
                  provide:]
                </p>
              </div>

              <div className="space-y-4">
                {[
                  "Full or partial tuition coverage",
                  "Training materials and supplies",
                  "Meals during training period",
                  "Internship opportunities",
                  "Job placement assistance",
                  "Career counseling",
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700 font-semibold">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Image Placeholder */}
            <div className="bg-gradient-to-br from-amber-200 to-blue-200 rounded-2xl border-4 border-dashed border-amber-300 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🎓</div>
                <p className="text-amber-700 font-bold text-lg">
                  Program Image
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarship Types */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Types of Scholarships
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Full Scholarship",
                coverage: "100% Tuition",
                desc: "[Edit - For economically disadvantaged students]",
              },
              {
                icon: DollarSign,
                title: "Partial Scholarship",
                coverage: "50-75% Tuition",
                desc: "[Edit - For students with moderate financial need]",
              },
              {
                icon: Lightbulb,
                title: "Merit Scholarship",
                coverage: "20-50% Tuition",
                desc: "[Edit - Based on academic/skill excellence]",
              },
            ].map((scholarship, index) => {
              const Icon = scholarship.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl border-2 border-gray-200 hover:border-amber-400 hover:shadow-xl transition-all"
                >
                  <Icon className="w-12 h-12 text-amber-600 mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {scholarship.title}
                  </h3>
                  <p className="text-amber-600 font-bold text-lg mb-4">
                    {scholarship.coverage}
                  </p>
                  <p className="text-gray-600">{scholarship.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Eligibility Criteria
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl border-2 border-blue-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Basic Requirements
              </h3>
              <ul className="space-y-3">
                {[
                  "Age 18 or above",
                  "Interested in skill development",
                  "Committed to completing the program",
                  "Valid identification documents",
                  "Willing to work hard and learn",
                ].map((req, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-blue-50 p-8 rounded-2xl border-2 border-amber-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Financial Criteria
              </h3>
              <ul className="space-y-3">
                {[
                  "[Edit family income threshold]",
                  "[Edit assets criteria]",
                  "[Edit employment status]",
                  "May require proof of income",
                  "Priority for below poverty line",
                ].map((criteria, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{criteria}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Application Process
          </h2>

          <div className="grid md:grid-cols-4 gap-4 mb-12">
            {[
              { step: "1", title: "Check Eligibility", icon: "✓" },
              { step: "2", title: "Submit Form", icon: "📝" },
              { step: "3", title: "Verification", icon: "🔍" },
              { step: "4", title: "Award Decision", icon: "🎓" },
            ].map((stage, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-amber-600 text-white rounded-full mb-4 text-2xl font-bold">
                  {stage.step}
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1">
                  {stage.title}
                </h3>
                <p className="text-2xl">{stage.icon}</p>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 p-8 rounded-2xl border-2 border-blue-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Required Documents
            </h3>
            <ul className="grid md:grid-cols-2 gap-4">
              {[
                "Application form (completed)",
                "Income proof/financial documents",
                "Educational certificates",
                "Identity proof (Aadhar/PAN)",
                "Medical fitness certificate",
                "Passport photos",
              ].map((doc, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-amber-600 text-lg">📄</span>
                  <span className="text-gray-700">{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Scholar Success Stories
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((story) => (
              <div
                key={story}
                className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden hover:shadow-xl transition-all"
              >
                <div className="bg-gradient-to-r from-blue-400 to-amber-400 h-32 flex items-center justify-center">
                  <div className="text-6xl">🌟</div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    [Scholar Name {story}]
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    [Background and program details]
                  </p>
                  <blockquote className="text-sm italic text-gray-700 border-l-4 border-amber-400 pl-4">
                    "The scholarship changed my life. I got quality training and
                    now have a great job."
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 via-amber-600 to-blue-800 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-20 -mb-20"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Future?
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Apply for our scholarship program and unlock your potential today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
              Apply Now
            </button>
            <button className="px-10 py-4 bg-white/20 text-white font-bold rounded-lg border-2 border-white hover:bg-white/30 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
