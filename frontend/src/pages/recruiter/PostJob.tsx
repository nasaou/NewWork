import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Card } from "../../components/ui/Card";
import {
  Briefcase,
  MapPin,
  Building2,
  DollarSign,
  FileText,
  Clock,
  Tags,
} from "lucide-react";

export const PostJob = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    employment_type: "full-time",
    description: "",
    salary_min: "",
    salary_max: "",
    skills: "",
  });
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const dataToSubmit = {
        ...formData,
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      };
      await api.post("/jobs", dataToSubmit);
      navigate("/my-jobs");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create job");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">
          Post a New Job
        </h1>
        <p className="text-neutral-500 mt-2">
          Create a new job listing to find the perfect candidate.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 border border-red-100 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          {error}
        </div>
      )}

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Job Title"
              name="title"
              placeholder="e.g. Senior Frontend Developer"
              value={formData.title}
              onChange={handleChange}
              required
              icon={<Briefcase className="w-4 h-4" />}
            />

            <Input
              label="Company Name"
              name="company"
              placeholder="e.g. Acme Corp"
              value={formData.company}
              onChange={handleChange}
              required
              icon={<Building2 className="w-4 h-4" />}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Location"
              name="location"
              placeholder="e.g. Remote, New York, NY"
              value={formData.location}
              onChange={handleChange}
              required
              icon={<MapPin className="w-4 h-4" />}
            />

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-neutral-700 block">
                Employment Type
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
                  <Clock className="w-4 h-4" />
                </div>
                <select
                  name="employment_type"
                  value={formData.employment_type}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-lg border border-neutral-200 bg-white pl-10 pr-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 transition-shadow shadow-sm appearance-none"
                >
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="contract">Contract</option>
                  <option value="internship">Internship</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <Input
              label="Required Skills"
              name="skills"
              placeholder="e.g. React, TypeScript, Node.js (comma separated)"
              value={formData.skills}
              onChange={handleChange}
              icon={<Tags className="w-4 h-4" />}
            />
            <p className="text-xs text-neutral-500 pl-1">
              Separate skills with commas. These will be used for candidate
              matching.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-neutral-700 block">
              Job Description
            </label>
            <div className="relative">
              <div className="absolute left-3 top-3 text-neutral-400">
                <FileText className="w-4 h-4" />
              </div>
              <textarea
                name="description"
                rows={6}
                placeholder="Describe the role, responsibilities, and requirements..."
                value={formData.description}
                onChange={handleChange}
                required
                className="block w-full rounded-lg border border-neutral-200 bg-white pl-10 pr-3 py-3 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 transition-shadow shadow-sm resize-y"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Minimum Salary (Annual)"
              name="salary_min"
              type="number"
              placeholder="e.g. 50000"
              value={formData.salary_min}
              onChange={handleChange}
              icon={<DollarSign className="w-4 h-4" />}
            />
            <Input
              label="Maximum Salary (Annual)"
              name="salary_max"
              type="number"
              placeholder="e.g. 80000"
              value={formData.salary_max}
              onChange={handleChange}
              icon={<DollarSign className="w-4 h-4" />}
            />
          </div>

          <div className="pt-4 flex items-center justify-end gap-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate("/my-jobs")}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={isLoading}>
              Post Job
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
