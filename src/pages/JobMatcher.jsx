import { useState } from "react";
import API from "../api/api";

import {
  Search,
  BriefcaseBusiness,
  MapPin,
  Sparkles,
  Code,
  Database,
  Shield,
  Palette,
  Cloud,
  TrendingUp,
  GraduationCap,
} from "lucide-react";

function JobMatcher() {
  const [role, setRole] = useState("");
  const [domain, setDomain] = useState("");
  const [experience, setExperience] = useState("Fresher");
  const [location, setLocation] = useState("");
  const [workMode, setWorkMode] = useState("Any");
  const [skills, setSkills] = useState("");
  const [loading, setLoading] = useState(false);

  // Career Domains
  const domains = [
    { name: "Software Development", icon: Code },
    { name: "Data Analytics", icon: Database },
    { name: "AI & Machine Learning", icon: Sparkles },
    { name: "Cybersecurity", icon: Shield },
    { name: "UI/UX Design", icon: Palette },
    { name: "Cloud Computing", icon: Cloud },
    { name: "Business & Management", icon: TrendingUp },
    { name: "Other", icon: GraduationCap },
  ];

  // Handle Job Search
  const handleSearch = async (e) => {
    e.preventDefault();

    if (!role.trim() || !domain) {
      alert("Please enter your preferred job role and select a career domain.");
      return;
    }

    const preferences = {
      role: role.trim(),
      domain,
      experience,
      location: location.trim(),
      workMode,
      skills: skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    };

    try {
      setLoading(true);

      const response = await API.post("/match-jobs", preferences);

      console.log("Submitted Preferences:", preferences);
      console.log("Backend Response:", response.data);

      alert("Your job preferences were successfully sent to CareerPilot!");
    } catch (error) {
      console.error("Job matching API error:", error);

      alert(
        "Unable to submit preferences. Please check whether your FastAPI backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <h1 className="text-3xl font-bold text-slate-800">
          Job Matcher
        </h1>

        <p className="mt-2 text-slate-500">
          Discover career opportunities that match your skills and interests.
        </p>

        {/* Search Form */}
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm md:p-8">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3">
              <Sparkles className="text-blue-600" size={25} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-800">
                Find Your Matching Job
              </h2>

              <p className="text-sm text-slate-500">
                Enter your career preferences below.
              </p>
            </div>
          </div>

          <form onSubmit={handleSearch} className="mt-8 space-y-6">

            {/* Job Role */}
            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Preferred Job Role *
              </label>

              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Example: Frontend Developer, Data Analyst..."
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Career Domain */}
            <div>
              <label className="mb-3 block font-medium text-slate-700">
                Select Your Career Domain *
              </label>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {domains.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      type="button"
                      key={item.name}
                      onClick={() => setDomain(item.name)}
                      className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                        domain === item.name
                          ? "border-blue-600 bg-blue-50 text-blue-700"
                          : "border-slate-200 hover:border-blue-400"
                      }`}
                    >
                      <Icon size={22} />

                      <span className="font-medium">
                        {item.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Experience */}
            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Experience Level
              </label>

              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              >
                <option>Fresher</option>
                <option>Internship Experience</option>
                <option>1–2 Years</option>
                <option>2–5 Years</option>
                <option>5+ Years</option>
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Preferred Location
              </label>

              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Example: Bangalore, Hyderabad, Delhi..."
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Work Mode */}
            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Preferred Work Mode
              </label>

              <select
                value={workMode}
                onChange={(e) => setWorkMode(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="Any">Any</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>

            {/* Skills */}
            <div>
              <label className="mb-2 block font-medium text-slate-700">
                Your Skills
              </label>

              <textarea
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="Example: HTML, CSS, JavaScript, React, Python..."
                rows="3"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />

              <p className="mt-1 text-xs text-slate-500">
                Enter your skills separated by commas.
              </p>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
            >
              <Search size={20} />

              {loading ? "Submitting..." : "Find Matching Jobs"}
            </button>

          </form>
        </div>

        {/* Job Information */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <BriefcaseBusiness
              className="mb-3 text-blue-600"
              size={28}
            />

            <h3 className="font-semibold text-slate-800">
              Recommended Jobs
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Job recommendations based on your preferences will appear here.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <MapPin className="mb-3 text-blue-600" size={28} />

            <h3 className="font-semibold text-slate-800">
              Career Opportunities
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Explore suitable opportunities based on your selected location and work mode.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default JobMatcher;