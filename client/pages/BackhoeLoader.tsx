import { Clock, Users, Award, Target, CheckCircle } from "lucide-react";

export default function BackhoeLoader() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Certified Backhoe Loader Operator
          </h1>
          <p className="text-lg text-blue-100 max-w-2xl">
            Master the operation and maintenance of backhoe loaders
          </p>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="bg-gradient-to-br from-blue-200 to-blue-100 rounded-2xl border-4 border-dashed border-blue-300 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🏗️</div>
                <p className="text-blue-700 font-bold">Training Image</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Program Overview
              </h2>
              <div className="prose prose-blue max-w-none text-gray-700 space-y-4">
                <p>
                  [Edit - Comprehensive backhoe loader operation training
                  program designed for professionals seeking certification and
                  career advancement in heavy equipment operation.]
                </p>
                <p>
                  [Add details - This program covers both theoretical knowledge
                  and hands-on practical experience with real backhoe loader
                  equipment at our training centers.]
                </p>
                <p>
                  [Add career prospects - Graduates are placed in construction
                  companies, mining operations, infrastructure projects, and
                  private contractors.]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Program Features
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: "⏱️", label: "3-6 Months", detail: "Flexible duration" },
              { icon: "👥", label: "15-20", detail: "Participants per batch" },
              { icon: "🏆", label: "Certified", detail: "Industry-recognized" },
              { icon: "💼", label: "85%", detail: "Placement rate" },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl border-2 border-gray-200 text-center hover:shadow-lg transition-all"
              >
                <p className="text-4xl mb-3">{feature.icon}</p>
                <p className="font-bold text-lg text-gray-900 mb-1">
                  {feature.label}
                </p>
                <p className="text-sm text-gray-600">{feature.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Training Modules
          </h2>
          <div className="space-y-4">
            {[
              {
                title: "Equipment Fundamentals",
                desc: "Understanding backhoe loader components, hydraulics, and control systems",
                hours: "40 hours",
              },
              {
                title: "Basic Operations",
                desc: "Starting, movement, digging, loading, and basic maneuvers",
                hours: "60 hours",
              },
              {
                title: "Advanced Techniques",
                desc: "Complex operations, precision digging, and challenging terrain work",
                hours: "50 hours",
              },
              {
                title: "Safety & Compliance",
                desc: "OSHA standards, workplace safety, accident prevention, and regulations",
                hours: "30 hours",
              },
              {
                title: "Maintenance & Troubleshooting",
                desc: "Preventive maintenance, common issues, and basic repairs",
                hours: "40 hours",
              },
            ].map((module, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900 mb-2">
                      {module.title}
                    </h3>
                    <p className="text-gray-600 mb-2">{module.desc}</p>
                    <div className="text-sm text-gray-500">
                      Duration: {module.hours}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Eligibility Criteria
              </h2>
              <ul className="space-y-3">
                {[
                  "Age: 18-50 years",
                  "Education: Class 8 minimum (basic literacy)",
                  "Physical fitness: Able to handle heavy equipment",
                  "No serious criminal record",
                  "Valid identification documents",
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
                Required Documents
              </h2>
              <ul className="space-y-3">
                {[
                  "Valid identity proof (Aadhar/PAN/Passport)",
                  "Educational certificates",
                  "Medical fitness certificate",
                  "Passport-size photographs",
                  "Address proof",
                ].map((doc, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Career Paths */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Career Opportunities
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                role: "Equipment Operator",
                sector: "Construction Companies",
                salary: "[Edit salary range]",
              },
              {
                role: "Site Supervisor",
                sector: "Infrastructure Projects",
                salary: "[Edit salary range]",
              },
              {
                role: "Equipment Technician",
                sector: "Mining Operations",
                salary: "[Edit salary range]",
              },
              {
                role: "Self-Employed Contractor",
                sector: "Private Contracting",
                salary: "[Edit salary range]",
              },
            ].map((career, index) => (
              <div
                key={index}
                className="bg-white border-2 border-blue-200 rounded-xl p-6 hover:shadow-lg transition-all"
              >
                <p className="text-3xl mb-2">💼</p>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  {career.role}
                </h3>
                <p className="text-gray-600 text-sm mb-3">{career.sector}</p>
                <p className="text-blue-600 font-semibold text-sm">
                  {career.salary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            How to Apply
          </h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              {
                step: "1",
                title: "Check Eligibility",
                desc: "Meet the criteria",
              },
              {
                step: "2",
                title: "Submit Application",
                desc: "Fill the form",
              },
              {
                step: "3",
                title: "Interview & Selection",
                desc: "Assessment test",
              },
              { step: "4", title: "Admission", desc: "Begin training" },
            ].map((stage, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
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
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Become a Certified Operator?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Join our next batch and start your career in heavy equipment
            operation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-all">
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
