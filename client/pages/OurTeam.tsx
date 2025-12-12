import { Award, Globe, Target } from "lucide-react";

export default function OurTeam() {
  // Board of Directors
  const boardOfDirectors = [
    {
      id: 1,
      name: "Smt. Lata Pandya",
      role: "Chairman",
      bio: "A visionary with more than 5 decades of leadership in education and social development as Principal/Regional Director of DAV Schools and Maharshi Group of Institutions.",
      image: "public/images/chairman.jpg",
    },
    {
      id: 2,
      name: "Shri Rahul Dave",
      role: "Vice Chairman",
      bio: "An astute professional with more than 3 decades of corporate experience and passion for helping the underprivileged.",
      image: "/images/team/rahul-dave.jpg",
    },
    {
      id: 3,
      name: "Smt. Nidhi Pandya",
      role: "Secretary",
      bio: "A teacher by profession with over a decade of experience, tirelessly working for social development.",
      image: "public/images/nidhi-pandya.jpg",
    },
    {
      id: 4,
      name: "Dr. Sumita Dave",
      role: "Additional Secretary",
      bio: "Doctorate in Management, passionate leader with over 3 decades in professional education, dedicated to helping the underprivileged.",
      image: "/images/team/sumita-dave.jpg",
    },
    {
      id: 5,
      name: "Smt. Shriti Pandey",
      role: "Treasurer",
      bio: "Educator and finance expert, supporting causes for the development of the Society.",
      image: "/images/team/shriti-pandey.jpg",
    },
    {
      id: 6,
      name: "Dr. Namita Dave",
      role: "Member",
      bio: "Senior ophthalmologist, passionate about serving the poor and needy, associated with leading hospitals and social welfare societies.",
      image: "/images/team/namita-dave.jpg",
    },
    {
      id: 7,
      name: "Suman Gupta",
      role: "Member",
      bio: "Social worker with two decades of service for social upliftment in Sagar District.",
      image: "/images/team/suman-gupta.jpg",
    },
  ];

  // Governing Council
  const governingCouncil = [
    {
      id: 1,
      name: "Shri Vineet Pandya",
      role: "Executive Director",
      bio: "Chief Administrator of SSD with 3 decades of experience in corporate and social sectors across India & Nepal.",
      image: "/images/team/vineet-pandya.jpg",
    },
    {
      id: 2,
      name: "Mr. Sujan Neupane",
      role: "Advisor",
      bio: "Professional with 2 decades in social development, specializing in project/program development, monitoring, and research.",
      image: "/images/team/sujan-neupane.jpg",
    },
    {
      id: 3,
      name: "Mr. Veenu ShamsherJung Bahadur Rana",
      role: "Advisor",
      bio: "Hotelier and defense lawyer, social worker, former President of Rotary International Sagar, Chairman of the Governing Council.",
      image: "/images/team/veenu-rana.jpg",
    },
    {
      id: 4,
      name: "Adv. Rajesh Gupta",
      role: "Advisor",
      bio: "Senior lawyer and tax consultant, supporting NGOs and social development projects for 3 decades.",
      image: "/images/team/rajesh-gupta.jpg",
    },
  ];

  // Administrative Staff
  const administrativeStaff = [
    { id: 1, name: "Mr. Gokulnath Tailang", role: "Mgr Finance & Accounts", bio: "", image: "/images/team/gokulnath-tailang.jpg" },
    { id: 2, name: "Mr. Rajnesh Paul", role: "Project Assistant (OTC)", bio: "", image: "/images/team/rajnesh-paul.jpg" },
    { id: 3, name: "Mr. Abhishek Kumar Sharma", role: "Trainer – Backhoe Loader (OTC)", bio: "", image: "/images/team/abhishek-sharma.jpg" },
    { id: 4, name: "Ms. Kajal Singh Thakur", role: "Project Co-ordinator", bio: "", image: "/images/team/kajal-thakur.jpg" },
    { id: 5, name: "Ms. Sonam Coubey", role: "Community Mobilization", bio: "", image: "/images/team/sonam-coubey.jpg" },
    { id: 6, name: "Mr. Jai Singh Mahobia", role: "Placement Officer", bio: "", image: "/images/team/jai-mahobia.jpg" },
  ];

  // Generic render function for sections
  const renderTeamSection = (title, members) => (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">{title}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((member) => (
            <div key={member.id} className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:shadow-xl transition-all group">
              {/* Image with full face visible */}
              <div className="h-48 w-full overflow-hidden bg-gray-100 flex items-center justify-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => { e.target.src = "/images/team/placeholder.png"; }}
                />
              </div>

              {/* Member Info */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-semibold text-sm mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Our Team</h1>
        <p className="text-lg text-blue-100 max-w-2xl mx-auto">
          Meet the dedicated professionals driving our mission forward
        </p>
      </section>

      {/* Team Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">What We Stand For</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: "Excellence", description: "Committed to delivering the highest quality programs and services" },
              { icon: Target, title: "Impact", description: "Focused on creating measurable and lasting change in communities" },
              { icon: Globe, title: "Inclusivity", description: "Working with all segments of society to ensure inclusive growth" },
            ].map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-xl border-2 border-blue-200 text-center hover:shadow-lg transition-all">
                  <Icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sections */}
      {renderTeamSection("Board of Directors", boardOfDirectors)}
      {renderTeamSection("Governing Council", governingCouncil)}
      {renderTeamSection("Administrative Staff", administrativeStaff)}
    </div>
  );
}
