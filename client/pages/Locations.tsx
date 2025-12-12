import { MapPin, Phone, Mail, Clock, Users } from "lucide-react";

export default function Locations() {
  const locations = [
    {
      id: 1,
      name: "New Delhi",
      status: "Main Office & Training Center",
      address: "[Add Address]",
      phone: "[Add Phone]",
      email: "[Add Email]",
      capacity: "500+",
      programs: "All Programs",
    },
    {
      id: 2,
      name: "Mumbai",
      status: "Regional Office",
      address: "[Add Address]",
      phone: "[Add Phone]",
      email: "[Add Email]",
      capacity: "300+",
      programs: "Training & Community",
    },
    {
      id: 3,
      name: "Bangalore",
      status: "Training Center",
      address: "[Add Address]",
      phone: "[Add Phone]",
      email: "[Add Email]",
      capacity: "250+",
      programs: "Training Programs",
    },
    {
      id: 4,
      name: "Kolkata",
      status: "Training Center",
      address: "[Add Address]",
      phone: "[Add Phone]",
      email: "[Add Email]",
      capacity: "200+",
      programs: "Training & Community",
    },
    {
      id: 5,
      name: "Chennai",
      status: "Regional Office",
      address: "[Add Address]",
      phone: "[Add Phone]",
      email: "[Add Email]",
      capacity: "200+",
      programs: "All Programs",
    },
    {
      id: 6,
      name: "Pune",
      status: "Training Center",
      address: "[Add Address]",
      phone: "[Add Phone]",
      email: "[Add Email]",
      capacity: "150+",
      programs: "Training Programs",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Our Locations</h1>
          <p className="text-lg text-blue-100 max-w-2xl">
            Visit any of our centers across India for training and support
          </p>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl border-2 border-dashed border-blue-300 h-96 flex items-center justify-center mb-8">
            <div className="text-center">
              <div className="text-7xl mb-4">🗺️</div>
              <p className="text-blue-700 font-semibold text-lg">
                Interactive Map
              </p>
              <p className="text-blue-600 text-sm mt-2">
                Embed your Google Map here showing all locations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Centers Across India
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((location) => (
              <div
                key={location.id}
                className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:shadow-xl transition-all group"
              >
                {/* Image Placeholder */}
                <div className="bg-gradient-to-br from-blue-200 to-blue-100 h-40 flex items-center justify-center border-b-2 border-gray-200">
                  <div className="text-5xl opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all">
                    🏢
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                      {location.name}
                    </h3>
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                      {location.status}
                    </span>
                  </div>

                  <div className="space-y-3 text-sm text-gray-600 border-t border-gray-200 pt-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-gray-900">Address</p>
                        <p>{location.address}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-gray-900">Phone</p>
                        <p>{location.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-gray-900">Email</p>
                        <p>{location.email}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Users className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-gray-900">
                          Training Capacity
                        </p>
                        <p>{location.capacity} participants</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-gray-900">Programs</p>
                        <p>{location.programs}</p>
                      </div>
                    </div>
                  </div>

                  <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all">
                    Get Directions
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visiting Info */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Visit Us
          </h2>
          <div className="bg-white rounded-xl border-2 border-blue-200 p-8 space-y-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Operating Hours
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>
                  <span className="font-semibold">Monday - Friday:</span> 9:00
                  AM - 6:00 PM
                </li>
                <li>
                  <span className="font-semibold">Saturday:</span> 10:00 AM -
                  4:00 PM
                </li>
                <li>
                  <span className="font-semibold">
                    Sunday & Public Holidays:
                  </span>{" "}
                  Closed
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Before Your Visit
              </h3>
              <p className="text-gray-600">
                We recommend scheduling a visit in advance. Contact your nearest
                center to book an appointment and learn more about available
                programs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
