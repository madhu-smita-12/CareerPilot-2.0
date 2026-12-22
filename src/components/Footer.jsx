
import { Sparkles, Mail, ArrowUp } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-6 md:px-16 py-12">
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-indigo-400" size={28} />
              <h2 className="text-xl font-bold">
                CareerPilot <span className="text-indigo-400">AI</span>
              </h2>
            </div>

            <p className="text-gray-400 text-sm">
              Your AI-powered career assistant to analyze resumes,
              discover jobs and prepare for interviews.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <div className="flex flex-col gap-3 text-gray-400 text-sm">
              <a href="#home">Home</a>
              <a href="#features">Features</a>
              <a href="#how-it-works">How It Works</a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <a href="mailto:contact@example.com">
              <Mail className="text-gray-400 hover:text-indigo-400" />
            </a>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 flex justify-between items-center">
          <p className="text-gray-500 text-sm">
            © 2026 CareerPilot AI. All rights reserved.
          </p>

          <a href="#home" className="flex items-center gap-2 text-gray-400">
            Back to Top <ArrowUp size={16} />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
