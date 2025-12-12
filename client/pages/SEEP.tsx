import { Leaf, Target, Users, TrendingUp } from "lucide-react";

export default function SEEP() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">SEEP Program</h1>
          <p className="text-lg text-green-100 max-w-2xl">
            Skills Enhancement and Empowerment Program for Sustainable
            Development
          </p>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Content */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                What is SEEP?
              </h2>
              <div className="prose prose-blue max-w-none text-gray-700 space-y-4">
                <p>
                  [Edit this section to describe your SEEP program objectives
                  and approach]
                </p>
                <p>The SEEP program focuses on:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>[Add program objective 1]</li>
                  <li>[Add program objective 2]</li>
                  <li>[Add program objective 3]</li>
                  <li>[Add program objective 4]</li>
                </ul>
                <p>[Add more details about program impact and reach]</p>
              </div>
            </div>

            {/* Image Placeholder */}
            <div className="bg-gradient-to-br from-green-200 to-green-100 rounded-2xl border-4 border-dashed border-green-300 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🌱</div>
                <p className="text-green-700 font-bold text-lg">
                  Program Image
                </p>
                <p className="text-green-600 text-sm mt-2">
                  Add SEEP program photo
                </p>
              </div>
            </div>
          </div>

          {/* Key Components */}
          <div className="bg-green-50 rounded-xl border-2 border-green-200 p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Program Components
            </h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  icon: Leaf,
                  title: "Community Focus",
                  description: "Edit - community-centered approach",
                },
                {
                  icon: Target,
                  title: "Skill Development",
                  description: "Edit - skill enhancement details",
                },
                {
                  icon: Users,
                  title: "Capacity Building",
                  description: "Edit - capacity building initiatives",
                },
                {
                  icon: TrendingUp,
                  title: "Sustainable Growth",
                  description: "Edit - growth and sustainability focus",
                },
              ].map((component, index) => {
                const Icon = component.icon;
                return (
                  <div
                    key={index}
                    className="bg-white p-6 rounded-lg border-l-4 border-green-600"
                  >
                    <Icon className="w-10 h-10 text-green-600 mb-3" />
                    <h3 className="font-bold text-gray-900 mb-2">
                      {component.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {component.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Beneficiary Stories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Success Stories
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((story) => (
              <div
                key={story}
                className="bg-white rounded-xl border-2 border-green-200 overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="bg-gradient-to-br from-green-200 to-green-100 h-40 flex items-center justify-center">
                  <div className="text-5xl">✨</div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    Story {story}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    [Add beneficiary name and background]
                  </p>
                  <blockquote className="text-sm italic text-gray-700 border-l-4 border-green-600 pl-4">
                    "Share the transformation journey and impact of SEEP program
                    in the beneficiary's life"
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Program Impact
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "[0]", label: "Communities Served" },
              { number: "[0]", label: "Beneficiaries" },
              { number: "[0]%", label: "Success Rate" },
              { number: "[0]", label: "Years of Operation" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <p className="text-green-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Get Involved with SEEP
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Be part of sustainable community development. Learn how you can
            support or participate in our SEEP initiatives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white font-bold rounded-lg hover:shadow-lg transition-all">
              Learn More
            </button>
            <button className="px-8 py-4 bg-white text-green-600 font-bold rounded-lg border-2 border-green-600 hover:bg-green-50 transition-all">
              Support SEEP
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
