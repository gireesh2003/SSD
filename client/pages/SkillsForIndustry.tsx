import { Zap, Briefcase, Award, Users } from "lucide-react";

export default function SkillsForIndustry() {
  const skills = [
    {
      title: "Technical Skills",
      icon: "🔧",
      description: "Industry-specific technical competencies",
    },
    {
      title: "Leadership",
      icon: "👥",
      description: "Management and supervision skills",
    },
    {
      title: "Digital Skills",
      icon: "💻",
      description: "Modern technology and software proficiency",
    },
    {
      title: "Soft Skills",
      icon: "🤝",
      description: "Communication and interpersonal abilities",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Skills for Industry
          </h1>
          <p className="text-lg text-blue-100 max-w-2xl">
            Industry-aligned training programs designed with employers
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="bg-gradient-to-br from-blue-200 to-blue-100 rounded-2xl border-4 border-dashed border-blue-300 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🏭</div>
                <p className="text-blue-700 font-bold">Program Image</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Program Overview
              </h2>
              <div className="prose prose-blue max-w-none text-gray-700 space-y-4">
                <p>[Edit - Program description and objectives]</p>
                <p>
                  [Add details about employer partnerships and industry
                  relevance]
                </p>
                <p>
                  [Describe the approach to identifying and meeting industry
                  skill needs]
                </p>
              </div>
            </div>
          </div>

          {/* Skills Categories */}
          <div className="grid md:grid-cols-4 gap-8 mt-16">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-blue-50 p-6 rounded-xl border-2 border-blue-200 text-center hover:shadow-lg transition-all"
              >
                <div className="text-4xl mb-4">{skill.icon}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  {skill.title}
                </h3>
                <p className="text-sm text-gray-600">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Partners */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Industry Partners
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            [Edit - Add list of partner companies and organizations]
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((partner) => (
              <div
                key={partner}
                className="bg-white p-8 rounded-lg border-2 border-blue-200 flex items-center justify-center h-32"
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">🏢</div>
                  <p className="text-sm text-gray-600">
                    [Partner Name {partner}]
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Benefits
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Industry Recognition",
                desc: "Certifications valued by employers",
              },
              {
                icon: Briefcase,
                title: "Job Placement",
                desc: "Direct employment opportunities",
              },
              {
                icon: Users,
                title: "Mentorship",
                desc: "Guidance from industry professionals",
              },
            ].map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl border-2 border-gray-200 hover:shadow-lg transition-all"
                >
                  <Icon className="w-10 h-10 text-blue-600 mb-4" />
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Upskill?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            [Add call-to-action text]
          </p>
          <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all">
            Enroll Now
          </button>
        </div>
      </section>
    </div>
  );
}
