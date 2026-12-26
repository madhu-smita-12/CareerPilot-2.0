import { useState } from "react";

function ProfileForm({ onClose, onSave, initialData, saving }) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    education: initialData?.education || "",
    branch: initialData?.branch || "",
    careerInterest: initialData?.careerInterest || "",
    careerGoal: initialData?.careerGoal || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white w-full max-w-xl rounded-2xl p-6 shadow-xl max-h-[90vh] overflow-y-auto">

        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {initialData?.name ? "Edit Your Profile" : "Complete Your Profile"}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Tell us about yourself and your career goals.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="text-gray-500 hover:text-gray-900 text-2xl disabled:opacity-50"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-sm font-medium mb-2">
              Full Name
            </label>

            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              disabled={saving}
              className="w-full border border-gray-300 rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Education
            </label>

            <select
              name="education"
              value={formData.education}
              onChange={handleChange}
              required
              disabled={saving}
              className="w-full border border-gray-300 rounded-lg p-3"
            >
              <option value="">Select education</option>
              <option>B.Tech</option>
              <option>B.E.</option>
              <option>BCA</option>
              <option>B.Sc</option>
              <option>MCA</option>
              <option>M.Tech</option>
              <option>BBA</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Branch / Specialization
            </label>

            <input
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              placeholder="Enter your branch"
              required
              disabled={saving}
              className="w-full border border-gray-300 rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Career Interest
            </label>

            <select
              name="careerInterest"
              value={formData.careerInterest}
              onChange={handleChange}
              required
              disabled={saving}
              className="w-full border border-gray-300 rounded-lg p-3"
            >
              <option value="">Select career interest</option>
              <option>Software Development</option>
              <option>Data Analytics</option>
              <option>AI / Machine Learning</option>
              <option>Cybersecurity</option>
              <option>UI / UX Design</option>
              <option>Cloud Computing</option>
              <option>Digital Marketing</option>
              <option>Finance</option>
              <option>Core Engineering</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Career Goal
            </label>

            <select
              name="careerGoal"
              value={formData.careerGoal}
              onChange={handleChange}
              required
              disabled={saving}
              className="w-full border border-gray-300 rounded-lg p-3"
            >
              <option value="">Select your goal</option>
              <option>Campus Placement</option>
              <option>Off-Campus Job</option>
              <option>Internship</option>
              <option>First Job</option>
              <option>Career Switch</option>
              <option>Higher Studies</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default ProfileForm;