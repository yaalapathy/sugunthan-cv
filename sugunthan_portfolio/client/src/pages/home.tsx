import { useState } from "react";
import { Menu, X, ExternalLink, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import portfolioData from "../portfolio-data.json";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedCareer, setExpandedCareer] = useState<number | null>(null);

  const sections = [
    { id: "home", label: "Home" },
    { id: "competencies", label: "Key Competencies" },
    { id: "career", label: "Career Glimpse" },
    { id: "expertise", label: "Expertise" },
    { id: "academia", label: "Academia" },
    { id: "contact", label: "Contact" },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case "home":
        return <HeroSection />;
      case "competencies":
        return <CompetenciesSection />;
      case "career":
        return <CareerSection expandedCareer={expandedCareer} setExpandedCareer={setExpandedCareer} />;
      case "expertise":
        return <ExpertiseSection />;
      case "academia":
        return <AcademiaSection />;
      case "contact":
        return <ContactSection />;
      default:
        return <HeroSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white shadow-lg">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SS</span>
            </div>
            <span className="hidden sm:inline font-bold text-slate-800">Sugunthan</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => {
                  setActiveSection(section.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeSection === section.id
                    ? "bg-blue-600 text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200">
            <div className="container py-4 flex flex-col gap-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => {
                    setActiveSection(section.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-200 ${
                    activeSection === section.id
                      ? "bg-blue-600 text-white"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="container py-8 md:py-12">
        {renderSection()}
      </main>
    </div>
  );
}

function HeroSection() {
  const { profile } = portfolioData;

  return (
    <div
      className="relative rounded-2xl overflow-hidden shadow-2xl mb-12"
      style={{
        backgroundImage: `url('${profile.heroBg}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-900/40" />

      <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center p-8 md:p-12">
        <div className="text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{profile.name}</h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-6">{profile.title}</p>
          <p className="text-base md:text-lg text-blue-50 mb-8 leading-relaxed">
            {profile.summary}
          </p>
          <div className="space-y-3 mb-8">
            <p className="text-blue-100">
              <span className="font-semibold">Experience:</span> {profile.experience}
            </p>
            <p className="text-blue-100">
              <span className="font-semibold">Email:</span>{" "}
              <a href={`mailto:${profile.email}`} className="hover:text-white underline">
                {profile.email}
              </a>
            </p>
            <p className="text-blue-100">
              <span className="font-semibold">Phone:</span>{" "}
              <a href={`tel:${profile.phone}`} className="hover:text-white underline">
                {profile.phone}
              </a>
            </p>
          </div>
          <Button
            asChild
            className="bg-white text-blue-600 hover:bg-blue-50 font-semibold"
          >
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              View LinkedIn Profile <ExternalLink className="ml-2" size={18} />
            </a>
          </Button>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl transform rotate-6 opacity-20" />
            <img
              src={profile.photo}
              alt="Sugunthan Selvarasu"
              className="relative w-80 h-96 object-cover rounded-2xl shadow-2xl border-4 border-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CompetenciesSection() {
  const { keyCompetencies } = portfolioData;

  return (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Key Competencies</h2>
        <p className="text-lg text-slate-600">
          Core expertise areas that drive project success
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {keyCompetencies.map((competency: any, idx: number) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex items-start gap-6">
              <img
                src={competency.icon}
                alt={competency.name}
                className="w-24 h-24 flex-shrink-0"
              />
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {competency.name}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {competency.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CareerSection({ expandedCareer, setExpandedCareer }: any) {
  const { careerGlimpse } = portfolioData;

  return (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Career Glimpse</h2>
        <p className="text-lg text-slate-600">
          Professional journey across India, Myanmar, Nepal, and Saudi Arabia
        </p>
      </div>

      <div className="space-y-6">
        {careerGlimpse.map((role: any, idx: number) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <div
              className="p-6 cursor-pointer"
              onClick={() =>
                setExpandedCareer(expandedCareer === idx ? null : idx)
              }
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {role.company}
                  </h3>
                  <p className="text-lg text-blue-600 font-semibold mb-1">
                    {role.position}
                  </p>
                  <p className="text-slate-600 mb-2">
                    {role.location} • {role.duration}
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    {role.description}
                  </p>
                </div>
                <ChevronDown
                  size={24}
                  className={`flex-shrink-0 text-blue-600 transition-transform duration-300 ${
                    expandedCareer === idx ? "rotate-180" : ""
                  }`}
                />
              </div>
            </div>

            {expandedCareer === idx && (
              <div className="bg-blue-50 border-t border-blue-200 p-6">
                <h4 className="font-bold text-slate-900 mb-4">Key Achievements:</h4>
                <ul className="space-y-3">
                  {(role.keyAchievements as string[]).map((achievement: string, aidx: number) => (
                    <li key={aidx} className="flex gap-3 text-slate-700">
                      <span className="text-blue-600 font-bold flex-shrink-0">✓</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ExpertiseSection() {
  const { demonstratedExpertise, images } = portfolioData;

  return (
    <div className="space-y-8">
      <div
        className="relative rounded-2xl overflow-hidden shadow-xl mb-12"
        style={{
          backgroundImage: `url('${images.expertiseBg}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 to-slate-900/40" />
        <div className="relative z-10 p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Demonstrated Expertise
          </h2>
          <p className="text-lg text-slate-100 max-w-2xl mx-auto">
            Comprehensive skill set in project management, infrastructure development, and operational excellence
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {demonstratedExpertise.map((expertise: any, idx: number) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300 flex items-start gap-4"
          >
            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
              {idx + 1}
            </div>
            <p className="text-slate-700 leading-relaxed">{expertise as string}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AcademiaSection() {
  const { academia, certifications, itSkills } = portfolioData;

  return (
    <div className="space-y-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Education & Certifications</h2>
        <p className="text-lg text-slate-600">
          Academic credentials and professional certifications
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Education */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Education</h3>
          {academia.map((edu: any, idx: number) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600"
            >
              <h4 className="text-lg font-bold text-slate-900 mb-2">
                {edu.qualification}
              </h4>
              <p className="text-blue-600 font-semibold mb-1">{edu.institution}</p>
              <p className="text-slate-600 text-sm">{edu.details}</p>
            </div>
          ))}
        </div>

        {/* Certifications & Skills */}
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Certifications</h3>
            <div className="space-y-3">
              {certifications.map((cert: string, idx: number) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg shadow-md p-4 flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0" />
                  <p className="text-slate-700">{cert}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6">IT Skills</h3>
            <div className="space-y-3">
              {itSkills.map((skill: string, idx: number) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg shadow-md p-4 flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0" />
                  <p className="text-slate-700">{skill}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactSection() {
  const { profile } = portfolioData;

  return (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Get in Touch</h2>
        <p className="text-lg text-slate-600">
          Connect with me through the following channels
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
          <div className="text-4xl mb-4">📧</div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Email</h3>
          <a
            href={`mailto:${profile.email}`}
            className="text-blue-600 hover:text-blue-800 underline"
          >
            {profile.email}
          </a>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
          <div className="text-4xl mb-4">📱</div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Phone</h3>
          <a
            href={`tel:${profile.phone}`}
            className="text-blue-600 hover:text-blue-800 underline"
          >
            {profile.phone}
          </a>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
          <div className="text-4xl mb-4">💼</div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">LinkedIn</h3>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 underline"
          >
            View Profile
          </a>
        </div>
      </div>
    </div>
  );
}
