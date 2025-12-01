import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Users,
  Briefcase,
  MapPin,
  Building2,
  Calendar,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  status: string;
  created_at: string;
  applications_count?: number;
  type?: string;
}

export const MyJobs = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await api.get("/my-jobs");
      setJobs(response.data);
    } catch (error) {
      console.error("Failed to fetch jobs", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      await api.delete(`/jobs/${id}`);
      setJobs(jobs.filter((job) => job.id !== id));
    } catch (error) {
      console.error("Failed to delete job", error);
      alert("Failed to delete job");
    }
  };

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
      </div>
    );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">
            My Jobs
          </h1>
          <p className="text-neutral-500 mt-2">
            Manage your job postings and view applications.
          </p>
        </div>
        <Link to="/post-job">
          <Button icon={<Plus className="w-4 h-4" />}>Post New Job</Button>
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search jobs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-neutral-200 text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
        />
      </div>

      {/* Jobs List */}
      {filteredJobs.length > 0 ? (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredJobs.map((job) => (
              <motion.div key={job.id} variants={item} layout>
                <Card className="group hover:border-brand-200 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between md:justify-start gap-4 mb-2">
                        <h3 className="text-lg font-semibold text-neutral-900 group-hover:text-brand-600 transition-colors">
                          {job.title}
                        </h3>
                        <Badge
                          variant={
                            job.status === "active" || job.status === "open"
                              ? "success"
                              : "secondary"
                          }
                          className="capitalize"
                        >
                          {job.status}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500">
                        <div className="flex items-center gap-1.5">
                          <Building2 className="w-4 h-4" />
                          {job.company}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          {new Date(job.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 border-t md:border-t-0 pt-4 md:pt-0 border-neutral-100">
                      <Link to={`/jobs/${job.id}/matches`}>
                        <Button
                          variant="secondary"
                          size="sm"
                          icon={<Sparkles className="w-4 h-4 text-brand-600" />}
                          className="border-brand-200 text-brand-700 bg-brand-50 hover:bg-brand-100"
                        >
                          Find Matches
                        </Button>
                      </Link>
                      <Link to={`/jobs/${job.id}/applications`}>
                        <Button
                          variant="secondary"
                          size="sm"
                          icon={<Users className="w-4 h-4" />}
                        >
                          {job.applications_count || 0} Applicants
                        </Button>
                      </Link>
                      <Link to={`/jobs/${job.id}/edit`}>
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={<Edit className="w-4 h-4" />}
                        >
                          Edit
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => handleDelete(job.id)}
                        icon={<Trash2 className="w-4 h-4" />}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12 bg-white rounded-xl border border-dashed border-neutral-300"
        >
          <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mx-auto mb-4 text-neutral-400">
            <Briefcase className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-medium text-neutral-900 mb-2">
            No jobs found
          </h3>
          <p className="text-neutral-500 mb-6">
            {searchTerm
              ? "Try adjusting your search terms"
              : "Get started by posting your first job opening"}
          </p>
          {!searchTerm && (
            <Link to="/post-job">
              <Button icon={<Plus className="w-4 h-4" />}>Post a Job</Button>
            </Link>
          )}
        </motion.div>
      )}
    </div>
  );
};
