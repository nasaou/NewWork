import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import {
  Building2,
  MapPin,
  Calendar,
  Briefcase,
  DollarSign,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary_min?: number;
  salary_max?: number;
  employment_type: string;
}

interface Application {
  id: number;
  status: string;
  created_at: string;
  job: Job;
}

export const Applications = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        // Assuming this endpoint exists for the candidate to get their applications
        const response = await api.get("/applications");
        setApplications(response.data);
      } catch (error) {
        console.error("Failed to fetch applications", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-brand-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">
          My Applications
        </h1>
        <p className="text-neutral-500 mt-2">
          Track the status of your job applications.
        </p>
      </div>

      {applications.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6 text-neutral-400">
            <Briefcase className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-neutral-900 mb-2">
            No applications yet
          </h3>
          <p className="text-neutral-500 mb-6 max-w-md mx-auto">
            You haven't applied to any jobs yet. Start swiping to find your next
            opportunity!
          </p>
          <Link
            to="/jobs"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-600 hover:bg-brand-700 transition-colors"
          >
            Find Jobs
          </Link>
        </Card>
      ) : (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-6"
        >
          {applications.map((app) => (
            <motion.div key={app.id} variants={item}>
              <Card className="group hover:shadow-md transition-all duration-200">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Job Icon */}
                  <div className="hidden md:flex w-16 h-16 rounded-xl bg-brand-50 text-brand-600 items-center justify-center font-bold text-2xl shrink-0">
                    {app.job.company.charAt(0)}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-neutral-900 group-hover:text-brand-600 transition-colors">
                          {app.job.title}
                        </h3>
                        <div className="flex items-center gap-2 text-neutral-500 font-medium mt-1">
                          <Building2 className="w-4 h-4" />
                          {app.job.company}
                        </div>
                      </div>
                      <Badge
                        variant={
                          app.status === "applied"
                            ? "secondary"
                            : app.status === "interviewing" || app.status === "shortlisted"
                            ? "brand"
                            : app.status === "hired" || app.status === "contacted"
                            ? "success"
                            : "warning"
                        }
                        className="self-start capitalize"
                      >
                        {app.status}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-y-2 gap-x-4 text-sm text-neutral-500 mb-4">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        {app.job.location}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Briefcase className="w-4 h-4" />
                        {app.job.employment_type}
                      </div>
                      {(app.job.salary_min || app.job.salary_max) && (
                        <div className="flex items-center gap-1.5">
                          <DollarSign className="w-4 h-4" />
                          {app.job.salary_min?.toLocaleString()} -{" "}
                          {app.job.salary_max?.toLocaleString()}
                        </div>
                      )}
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        Applied on{" "}
                        {new Date(app.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  {/* Action (if needed in future) */}
                  <div className="flex items-center">
                    {/* Placeholder for future 'View Details' or similar */}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};
