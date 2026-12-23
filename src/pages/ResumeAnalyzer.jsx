import { useState, useEffect } from "react";
import {
  FileText,
  UploadCloud,
  Trash2,
  Sparkles,
  FileCheck,
  AlertCircle,
  CheckCircle,
  Lightbulb,
} from "lucide-react";

function ResumeAnalyzer() {
  const [resume, setResume] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a PDF file only.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File size should not exceed 5MB.");
      return;
    }

    setResume(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    handleFile(event.dataTransfer.files[0]);
  };

  const removeResume = () => {
    setResume(null);
  };

  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!resume) {
      setPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(resume);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [resume]);

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-3xl font-bold text-slate-800">
          Resume Analyzer
        </h1>

        <p className="mt-2 text-slate-500">
          Upload your resume to prepare for your career journey.
        </p>

        {/* Upload Section */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`mt-8 rounded-2xl border-2 border-dashed p-10 text-center transition ${
            isDragging
              ? "border-blue-600 bg-blue-50"
              : "border-slate-300 bg-white"
          }`}
        >
          <UploadCloud className="mx-auto h-12 w-12 text-blue-600" />

          <h2 className="mt-4 text-xl font-semibold text-slate-800">
            Drag and Drop Your Resume
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Upload your resume in PDF format (Maximum 5MB)
          </p>

          <label className="mt-6 inline-block cursor-pointer rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700">
            Choose PDF File
            <input
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={(e) => handleFile(e.target.files[0])}
            />
          </label>

          {resume && (
            <div className="mt-6 rounded-lg bg-slate-100 p-4 text-left">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <FileText className="text-blue-600" />
                  <div>
                    <p className="font-medium text-slate-800">
                      {resume.name}
                    </p>
                    <p className="text-sm text-slate-500">
                      {(resume.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                </div>

                <button
                  onClick={removeResume}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* PDF Preview */}
        {previewUrl && (
          <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-slate-800">
              Resume Preview
            </h2>

            <iframe
              src={previewUrl}
              title="Resume Preview"
              className="h-[600px] w-full rounded-lg border"
            />
          </div>
        )}

        {/* Analyze Button */}
        <button
          disabled={!resume}
          onClick={() =>
            alert("AI Resume Analysis will be available after backend integration.")
          }
          className="mt-6 flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          <Sparkles size={20} />
          Analyze Resume
        </button>

        {/* Analysis Overview */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-slate-800">
            Analysis Overview
          </h2>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Resume Score", icon: FileCheck },
              { title: "Skills Identified", icon: CheckCircle },
              { title: "Missing Skills", icon: AlertCircle },
              { title: "Resume Strengths", icon: Sparkles },
              { title: "Improvement Suggestions", icon: Lightbulb },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl bg-white p-6 shadow-sm"
                >
                  <Icon className="mb-3 text-blue-600" size={25} />

                  <h3 className="font-semibold text-slate-800">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Awaiting resume analysis
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

export default ResumeAnalyzer;