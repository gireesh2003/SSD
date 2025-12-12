import { Clock, Users, Award, Target, CheckCircle } from "lucide-react";

interface TrainingProgramProps {
  title: string;
  shortTitle?: string;
  icon?: string;
  color?: string;
}

export default function TrainingProgramTemplate({
  title = "Certified Training Program",
  shortTitle = "Training",
  icon = "🎓",
  color = "blue",
}: TrainingProgramProps) {
  const colorClasses = {
    blue: {
      primary: "from-blue-600 to-blue-800",
      secondary: "from-blue-200 to-blue-100",
      accent: "blue",
    },
    purple: {
      primary: "from-purple-600 to-purple-800",
      secondary: "from-purple-200 to-purple-100",
      accent: "purple",
    },
    indigo: {
      primary: "from-indigo-600 to-indigo-800",
      secondary: "from-indigo-200 to-indigo-100",
      accent: "indigo",
    },
  };

  const colorSet =
    colorClasses[color as keyof typeof colorClasses] || colorClasses.blue;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section
        className={`bg-gradient-to-r ${colorSet.primary} text-white py-16 px-4 sm:px-6 lg:px-8`}
      >
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{title}</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            Industry-recognized certification program
          </p>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div
              className={`bg-gradient-to-br ${colorSet.secondary} rounded-2xl border-4 border-dashed border-${color}-300 h-96 flex items-center justify-center`}
            >
              <div className="text-center">
                <div className="text-6xl mb-4">{icon}</div>
                <p className={`text-${color}-700 font-bold`}>Program Image</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                About This Program
              </h2>
              <div className="prose prose-blue max-w-none text-gray-700 space-y-4">
                <p>
                  [Edit - Program description and what participants will learn]
                </p>
                <p>
                  [Add details about training methodology and hands-on
                  experience]
                </p>
                <p>
                  [Describe career prospects and job opportunities after
                  completion]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section
        className={`py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b ${colorSet.secondary} to-white`}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Program Features
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Clock, label: "[Duration]", detail: "Program length" },
              {
                icon: Users,
                label: "[Batch Size]",
                detail: "Participants per batch",
              },
              {
                icon: Award,
                label: "Certification",
                detail: "Industry-recognized",
              },
              { icon: Target, label: "[Placement]%", detail: "Success rate" },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl border-2 border-gray-200 text-center hover:shadow-lg transition-all"
                >
                  <Icon
                    className={`w-10 h-10 text-${color}-600 mx-auto mb-3`}
                  />
                  <p className="font-bold text-lg text-gray-900 mb-1">
                    {feature.label}
                  </p>
                  <p className="text-sm text-gray-600">{feature.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Curriculum</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((module) => (
              <div
                key={module}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle
                    className={`w-6 h-6 text-${color}-600 flex-shrink-0 mt-1`}
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900 mb-2">
                      Module {module}: [Add Module Title]
                    </h3>
                    <p className="text-gray-600 mb-3">
                      [Add module description and learning outcomes]
                    </p>
                    <div className="text-sm text-gray-500">
                      Duration: [Add hours/weeks]
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility & Requirements */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Eligibility
              </h2>
              <ul className="space-y-3">
                {[
                  "[Add eligibility criterion 1]",
                  "[Add eligibility criterion 2]",
                  "[Add eligibility criterion 3]",
                  "[Add eligibility criterion 4]",
                ].map((criterion, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                What You'll Need
              </h2>
              <ul className="space-y-3">
                {[
                  "[Document requirement 1]",
                  "[Document requirement 2]",
                  "[Document requirement 3]",
                  "[Document requirement 4]",
                ].map((requirement, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Success Stories
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((story) => (
              <div
                key={story}
                className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:shadow-lg transition-all"
              >
                <div
                  className={`bg-gradient-to-br ${colorSet.secondary} h-40 flex items-center justify-center`}
                >
                  <div className="text-5xl">👤</div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    [Graduate Name {story}]
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Current Position: [Add job title]
                  </p>
                  <blockquote className="text-sm italic text-gray-700 border-l-4 border-gray-300 pl-4">
                    "[Add testimonial about how the program helped them]"
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section
        className={`py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b ${colorSet.secondary} to-white`}
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            How to Apply
          </h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              {
                step: "1",
                title: "Eligibility Check",
                desc: "Verify you meet requirements",
              },
              { step: "2", title: "Submit Form", desc: "Complete application" },
              { step: "3", title: "Interview", desc: "Assessment interview" },
              { step: "4", title: "Enrollment", desc: "Begin training" },
            ].map((stage, index) => (
              <div key={index} className="text-center">
                <div
                  className={`w-12 h-12 bg-${color}-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold`}
                >
                  {stage.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{stage.title}</h3>
                <p className="text-sm text-gray-600">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className={`py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r ${colorSet.primary} text-white`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Training?
          </h2>
          <p className="text-white/90 mb-8 text-lg">
            [Add motivational message about the program]
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-gray-900 font-bold rounded-lg hover:bg-gray-100 transition-all">
              Apply Now
            </button>
            <button className="px-8 py-4 bg-white/20 text-white font-bold rounded-lg border-2 border-white hover:bg-white/30 transition-all">
              Download Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
