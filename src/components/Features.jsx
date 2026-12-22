
import {
  FileText,
  BriefcaseBusiness,
  Target,
  ChartNoAxesCombined,
  BookOpen,
  MessageSquare,
  TrendingUp,
  ArrowRight
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "AI Resume Analyzer",
    description:
      "Upload your resume and automatically extract skills, education and experience."
  },
  {
    icon: BriefcaseBusiness,
    title: "Smart Job Matcher",
    description:
      "Compare your resume with job descriptions and discover suitable job opportunities."
  },
  {
    icon: Target,
    title: "Placement Readiness",
    description:
      "Understand your placement preparation level through an AI-powered readiness score."
  },
  {
    icon: ChartNoAxesCombined,
    title: "Skill Gap Analysis",
    description:
      "Identify missing skills and discover the areas you need to improve."
  },
  {
    icon: BookOpen,
    title: "Personalized Learning Roadmap",
    description:
      "Get a personalized learning plan based on your career goals and skill gaps."
  },
  {
    icon: MessageSquare,
    title: "AI Interview Coach",
    description:
      "Practice technical and HR interview questions and receive feedback on your answers."
  },
  {
    icon: TrendingUp,
    title: "Placement Progress Tracker",
    description:
      "Monitor your learning activities, interview practice and career preparation progress."
  }
];

function Features() {
  return (
    <section id="features" className="py-20 px-6 md:px-16 bg-white">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-indigo-600 font-semibold mb-3">
            OUR FEATURES
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Everything You Need to Build Your Career
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Explore intelligent tools designed to improve your skills,
            prepare for interviews and achieve your career goals.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className={`p-7 rounded-2xl border border-gray-200
                hover:border-indigo-300 hover:shadow-xl
                hover:-translate-y-1 transition duration-300
                ${index === 6 ? "lg:col-span-3 lg:flex lg:items-center lg:gap-8" : ""}`}
              >

                <div className="bg-indigo-100 w-14 h-14 rounded-xl flex items-center justify-center mb-5 shrink-0">
                  <Icon size={28} className="text-indigo-600" />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>

                  <a
                    href="#how-it-works"
                    className="inline-flex items-center gap-2 mt-5 text-indigo-600 font-semibold text-sm hover:gap-3 transition-all"
                  >
                    Explore Feature
                    <ArrowRight size={16} />
                  </a>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Features;
