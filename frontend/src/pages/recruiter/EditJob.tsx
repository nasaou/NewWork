import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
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
  AlertCircle,
} from "lucide-react";

export const EditJob = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    employment_type: "full-time",
    description: "",
    salary_min: "",
    salary_max: "",
    status: "open",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const response = await api.get(`/jobs/${id}`);
      const job = response.data;
      setFormData({
        title: job.title,
        company: job.company,
        location: job.location,
        employment_type: job.employment_type,
        description: job.description,
        salary_min: job.salary_min || "",
        salary_max: job.salary_max || "",
        status: job.status,
      });
    } catch (error) {
      console.error("Failed to fetch job", error);
      setError("Failed to load job details");
    } finally {
      setLoading(false);
    }
  };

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
    setSaving(true);
    try {
      await api.put(`/jobs/${id}`, formData);
      navigate("/my-jobs");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update job");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">
            Edit Job
          </h1>
          <p className="text-neutral-500 mt-2">
            Update the details of your job listing.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-neutral-700">Status:</span>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={`rounded-lg border-neutral-200 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm font-medium py-2 pl-3 pr-8 ${
              formData.status === "open" || formData.status === "active"
                ? "text-green-600 bg-green-50 border-green-200"
                : "text-neutral-600 bg-neutral-50"
            }`}
          >
            <option value="open">Open</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 border border-red-100 flex items-center gap-3">
          <AlertCircle className="w-5 h-5" />
          {error}
        </div>
      )}

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Job Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              icon={<Briefcase className="w-4 h-4" />}
            />

            <Input
              label="Company Name"
              name="company"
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
              value={formData.salary_min}
              onChange={handleChange}
              icon={<DollarSign className="w-4 h-4" />}
            />
            <Input
              label="Maximum Salary (Annual)"
              name="salary_max"
              type="number"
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
            <Button type="submit" isLoading={saving}>
              Save Changes
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
