import { Quote } from "lucide-react";

export default function ChairmansMessage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Chairman's Message
          </h1>
          <p className="text-lg text-blue-100">
            A message from our visionary leadership
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Chairman Profile */}
          <div className="mb-16">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              {/* Image + Info */}
              <div className="md:col-span-1">
                {/* Image */}
                <div className="mb-4">
                  <img
                    src="client/images/chairman.jpg"
                    alt="Chairman Lata Pandya"
                    className="rounded-xl border-2 border-blue-300 h-96 w-full object-cover"
                  />
                </div>
                {/* Info */}
                <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-200">
                  <h3 className="font-bold text-lg text-gray-900">
                    Mrs. Lata Pandya
                  </h3>
                  <p className="text-blue-600 text-sm">Chairperson & Founder</p>
                  <p className="text-gray-600 text-xs mt-2">
                    [Years of Experience]
                  </p>
                </div>
              </div>

              {/* Message */}
              <div className="md:col-span-2">
                <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-8 rounded-r-lg">
                  <Quote className="w-8 h-8 text-blue-600 mb-4" />
                  <p className="text-lg text-gray-900 font-semibold italic">
                    It gives me immense pride and gratitude to address you as the Chairperson of Swaraj Society for Development. Our organization was founded with a simple yet powerful vision — to create a community where growth, empowerment, and collective progress are accessible to every individual.
                    Over the years, we have worked with dedication to bring transparency, unity, and development to our society. Every initiative we undertake — whether it is improving infrastructure, ensuring fair governance, promoting welfare programs, or strengthening community bonds — is driven by the belief that true progress comes when we rise together.
                    As we continue to move forward, I assure you that our focus will remain on integrity, inclusiveness, and service. With the support of our committed team and the trust of our residents, we will continue to build a society that reflects safety, harmony, and opportunity for all.
                    I extend my heartfelt thanks to each member for your cooperation and active participation. Let us continue to work hand in hand to shape a brighter and more empowered future for our community.<br/>
                    Warm regards,<br/>
                    Mrs. Lata Pandya<br/>
                    Chairperson, Swaraj Society for Development
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Points */}
          <div className="bg-gradient-to-b from-blue-50 to-white rounded-xl border-2 border-blue-200 p-8 mt-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Key Initiatives
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Skill Development",
                  description: "Edit this to describe the skill development initiatives",
                },
                {
                  title: "Community Empowerment",
                  description: "Edit this to describe community empowerment programs",
                },
                {
                  title: "Employment Generation",
                  description: "Edit this to describe employment initiatives",
                },
                {
                  title: "Sustainable Development",
                  description: "Edit this to describe sustainable development goals",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg border-l-4 border-blue-600 hover:shadow-lg transition-all"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
