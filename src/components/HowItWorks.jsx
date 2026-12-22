
import {
  Upload,
  BrainCircuit,
  Target,
  GraduationCap
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Your Resume",
    description:
      "Upload your resume in PDF format to get started with your career analysis."
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI Analyzes Your Resume",
    description:
      "Our AI extracts your skills, education, experience and other important details."
  },
  {
    number: "03",
    icon: Target,
    title: "Discover Skill Gaps",
    description:
      "Compare your skills with job requirements and identify areas for improvement."
  },
  {
    number: "04",
    icon: GraduationCap,
    title: "Prepare for Interviews",
    description:
      "Get job-specific interview questions and prepare confidently for placements."
  }
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 px-6 md:px-16 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-indigo-600 font-semibold mb-3">
            HOW IT WORKS
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Start Your Career Journey in 4 Steps
          </h2>

          <p className="text-gray-600 mt-4">
            A simple process to help you become job-ready.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition"
              >
                <div className="flex justify-between items-center mb-6">
                  <div className="bg-indigo-100 p-4 rounded-xl">
                    <Icon size={28} className="text-indigo-600" />
                  </div>

                  <span className="text-3xl font-bold text-indigo-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;
