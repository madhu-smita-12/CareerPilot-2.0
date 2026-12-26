import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  BriefcaseBusiness,
  Target,
  TrendingUp,
  BookOpen,
  MessageSquare,
  Sparkles,
  UserRound,
} from "lucide-react";

import API from "../api/api";
import ProfileForm from "../components/ProfileForm.jsx";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Resume Analyzer", icon: FileText },
  { name: "Job Matcher", icon: BriefcaseBusiness },
  { name: "Placement Readiness", icon: Target },
  { name: "Skill Gap Analysis", icon: TrendingUp },
  { name: "Learning Roadmap", icon: BookOpen },
  { name: "Interview Preparation", icon: MessageSquare },
];

function Dashboard() {
  const [showProfileForm, setShowProfileForm] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    education: "",
    branch: "",
    careerInterest: "",
    careerGoal: "",
  });

  const [profileLoading, setProfileLoading] = useState(true);
  const [profileSaving, setProfileSaving] = useState(false);

  // Generate and store a unique student ID in the browser
  const [studentId] = useState(() => {
    let id = localStorage.getItem("careerpilot_student_id");

    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("careerpilot_student_id", id);
    }

    return id;
  });

  // Load saved profile from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get(`/profile/${studentId}`);

        if (response.data.profile) {
          setProfile(response.data.profile);
        }
      } catch (error) {
        if (error.response?.status !== 404) {
          console.error("Error loading profile:", error);
        }
      } finally {
        setProfileLoading(false);
      }
    };

    fetchProfile();
  }, [studentId]);

  // Save or update profile
  const handleSaveProfile = async (data) => {
    try {
      setProfileSaving(true);

      const response = await API.put(
        `/profile/${studentId}`,
        data
      );

      setProfile(response.data.profile || data);

      setShowProfileForm(false);

      alert("Profile saved successfully!");
    } catch (error) {
      console.error("Error saving profile:", error);

      alert(
        error.response?.data?.detail ||
        "Unable to save your profile. Please try again."
      );
    } finally {
      setProfileSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* Sidebar */}
      <aside className="hidden md:block w-64 shrink-0 bg-white border-r border-gray-200 p-5">

        <div className="flex items-center gap-2 mb-10">
          <Sparkles className="text-indigo-600" size={27} />

          <h1 className="text-xl font-bold text-gray-900">
            CareerPilot <span className="text-indigo-600">2.0</span>
          </h1>
        </div>

        <p className="text-xs text-gray-400 font-semibold mb-4">
          MAIN MENU
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                to={
                  item.name === "Resume Analyzer"
                    ? "/resume-analyzer"
                    : item.name === "Job Matcher"
                    ? "/job-matcher"
                    : "/dashboard"
                }
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition ${
                  item.name === "Dashboard"
                    ? "bg-indigo-50 text-indigo-600 font-semibold"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </Link>
            );
          })}
        </nav>

      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 min-w-0 p-6 md:p-10">

        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">

          <div>
            <p className="text-gray-500 text-sm">
              Welcome to CareerPilot 2.0
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-1">
              Your Career Dashboard
            </h2>
          </div>

          <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700 transition">
            <Sparkles size={18} />
            AI Assistant
          </button>

        </div>

        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-7 text-white mb-8">

          <h3 className="text-2xl font-bold">
            Ready to become job-ready?
          </h3>

          <p className="text-indigo-100 mt-2">
            Analyze your skills, improve your profile and prepare
            confidently for your next opportunity.
          </p>

        </div>

        {/* Profile and Placement Readiness */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          {/* Student Profile */}
          <div className="md:col-span-2 bg-white border border-gray-200 rounded-xl p-6">

            {profileLoading ? (
              <p className="text-gray-500 text-sm">
                Loading your profile...
              </p>
            ) : (
              <>
                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center">
                    <UserRound className="text-indigo-600" size={28} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {profile.name || "Your Profile"}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {profile.education && profile.branch
                        ? `${profile.education} | ${profile.branch}`
                        : "Complete your profile to get personalized career guidance."}
                    </p>
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">
                      Career Interest
                    </p>

                    <p className="font-semibold mt-1">
                      {profile.careerInterest || "Not selected yet"}
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">
                      Career Goal
                    </p>

                    <p className="font-semibold mt-1">
                      {profile.careerGoal || "Not selected yet"}
                    </p>
                  </div>

                </div>

                <button
                  onClick={() => setShowProfileForm(true)}
                  className="text-sm text-indigo-600 font-semibold mt-5 hover:text-indigo-800"
                >
                  {profile.name
                    ? "Edit Your Profile →"
                    : "Complete Your Profile →"}
                </button>
              </>
            )}

          </div>

          {/* Placement Readiness */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">

            <h3 className="font-bold text-gray-900">
              Placement Readiness
            </h3>

            <div className="mt-5 text-center">

              <p className="text-4xl font-bold text-indigo-600">
                --
              </p>

              <p className="text-sm text-gray-500 mt-2">
                Complete your profile to calculate your score.
              </p>

            </div>

            <div className="w-full bg-gray-100 rounded-full h-2 mt-5">
              <div className="bg-indigo-600 h-2 rounded-full w-0"></div>
            </div>

          </div>

        </div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">

          {[
            {
              title: "Resume Analysis",
              description: "Analyze your resume",
              icon: FileText,
            },
            {
              title: "Job Matching",
              description: "Find relevant job roles",
              icon: BriefcaseBusiness,
            },
            {
              title: "Skill Gap",
              description: "Discover missing skills",
              icon: Target,
            },
            {
              title: "Interview Practice",
              description: "Prepare for interviews",
              icon: MessageSquare,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition"
              >

                <div className="bg-indigo-50 p-3 rounded-lg w-fit">
                  <Icon className="text-indigo-600" size={23} />
                </div>

                <h3 className="font-bold text-gray-900 mt-5">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

        {/* Bottom Section */}
        <div className="grid lg:grid-cols-2 gap-6 mt-8">

          {/* Career Preparation */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">

            <h3 className="text-lg font-bold text-gray-900">
              Career Preparation
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Your career preparation overview will appear here.
            </p>

            <div className="mt-6 bg-gray-50 rounded-lg p-5 text-center">

              <Target className="mx-auto text-indigo-500 mb-2" size={30} />

              <p className="text-gray-600 text-sm">
                Upload your resume to begin your analysis.
              </p>

            </div>

          </div>

          {/* Recommended Next Steps */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">

            <h3 className="text-lg font-bold text-gray-900">
              Recommended Next Steps
            </h3>

            <div className="space-y-4 mt-5 text-sm text-gray-600">
              <p>01. Upload your latest resume</p>
              <p>02. Select your desired job role</p>
              <p>03. Analyze your skill gaps</p>
              <p>04. Start interview preparation</p>
            </div>

          </div>

        </div>

        {/* Profile Form Popup */}
        {showProfileForm && (
          <ProfileForm
            initialData={profile}
            onClose={() => setShowProfileForm(false)}
            onSave={handleSaveProfile}
            saving={profileSaving}
          />
        )}

      </main>

    </div>
  );
}

export default Dashboard;