
import {
  ArrowRight,
  FileText,
  BriefcaseBusiness,
  Target,
  Sparkles,
  TrendingUp,
  MessageSquare
} from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-6 md:px-16 py-20 flex items-center"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <span className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles size={16} />
            AI-Powered Career Growth Platform
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Your Career.
            <span className="text-indigo-600"> Your Future.</span>
            <br />
            Powered by AI.
          </h1>

          <p className="text-gray-600 text-lg mt-6 leading-relaxed">
            Build your career with intelligent resume analysis,
            smart job matching, personalized learning roadmaps
            and AI-powered interview preparation.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#features"
              className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              Explore Features
              <ArrowRight size={18} />
            </a>

            <a
              href="#how-it-works"
              className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-50 transition"
            >
              How It Works
            </a>
          </div>

          <div className="flex flex-wrap gap-5 mt-8 text-sm text-gray-500">
            <span>✓ Resume Analysis</span>
            <span>✓ Career Guidance</span>
            <span>✓ Interview Practice</span>
          </div>
        </div>

        {/* Right Content - Readiness Preview */}
        <div className="bg-white rounded-2xl shadow-xl p-7 border border-gray-100">

          <div className="flex justify-between items-center mb-7">
            <div>
              <h2 className="font-bold text-xl text-gray-900">
                Career Overview
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Your career preparation at a glance
              </p>
            </div>

            <div className="bg-indigo-100 p-3 rounded-xl">
              <Sparkles className="text-indigo-600" size={24} />
            </div>
          </div>

          {/* Readiness Score */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-5 text-white mb-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-indigo-100 text-sm">
                  Placement Readiness
                </p>

                <h3 className="text-4xl font-bold mt-2">
                  AI Analysis
                </h3>

                <p className="text-indigo-100 text-xs mt-2">
                  Understand your career preparation level
                </p>
              </div>

              <Target size={42} />
            </div>
          </div>

          {/* Feature Overview */}
          <div className="space-y-4">

            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
              <div className="bg-indigo-100 p-3 rounded-lg">
                <FileText className="text-indigo-600" size={22} />
              </div>

              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 text-sm">
                  Resume Analysis
                </h4>
                <p className="text-gray-500 text-xs mt-1">
                  Analyze your profile and skills
                </p>
              </div>
              <TrendingUp className="text-indigo-500" size={20} />
            </div>

            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
              <div className="bg-purple-100 p-3 rounded-lg">
                <BriefcaseBusiness className="text-purple-600" size={22} />
              </div>

              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 text-sm">
                  Smart Job Matching
                </h4>
                <p className="text-gray-500 text-xs mt-1">
                  Discover relevant job opportunities
                </p>
              </div>
              <TrendingUp className="text-purple-500" size={20} />
            </div>

            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
              <div className="bg-blue-100 p-3 rounded-lg">
                <MessageSquare className="text-blue-600" size={22} />
              </div>

              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 text-sm">
                  AI Interview Coach
                </h4>
                <p className="text-gray-500 text-xs mt-1">
                  Practise and improve your answers
                </p>
              </div>
              <TrendingUp className="text-blue-500" size={20} />
            </div>

          </div>

          <p className="text-xs text-gray-400 text-center mt-5">
            Your personal AI-powered career assistant
          </p>

        </div>

      </div>
    </section>
  );
}

export default Hero;
