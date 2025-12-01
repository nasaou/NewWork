import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import api from "../lib/api";
import {
  ArrowRight,
  Briefcase,
  Users,
  TrendingUp,
  FileText,
  Loader2,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "../components/ui/Badge";

interface DashboardStat {
  label: string;
  value: string | number;
  trend: string;
  icon: string;
  color: string;
}

interface DashboardActivity {
  id: number;
  type: string;
  title: string;
  description: string;
  time: string;
  user_avatar: string;
}

interface TopJob {
  id: number;
  title: string;
  company: string;
  applicants: number;
  status: string;
}

interface DashboardData {
  stats: DashboardStat[];
  activity: DashboardActivity[];
  application_stats?: Record<string, number>;
  top_jobs?: TopJob[];
}

const iconMap: Record<string, any> = {
  Briefcase,
  Users,
  TrendingUp,
  CheckCircle,
};

export const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/dashboard/stats");
        setData(response.data);
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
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
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      {/* Welcome Header */}
      <motion.div
        variants={item}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">
            Welcome back, {user?.name}
          </h1>
          <p className="text-neutral-500 mt-2">
            Here's what's happening with your{" "}
            {user?.role === "recruiter" ? "hiring pipeline" : "job search"}{" "}
            today.
          </p>
        </div>
        <Button
          onClick={() =>
            navigate(user?.role === "recruiter" ? "/post-job" : "/jobs")
          }
          className="w-full md:w-auto"
        >
          {user?.role === "recruiter" ? "Post a New Job" : "Find Jobs"}
        </Button>
      </motion.div>

      {/* Stats Grid - Renders Recruiter (Active Jobs, Applicants, Shortlisted) or Candidate stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {data?.stats.map((stat, index) => {
          const Icon = iconMap[stat.icon] || Briefcase;
          const isPrimary = index === 0;

          return (
            <Card
              key={index}
              variants={item}
              initial="hidden"
              animate="show"
              className={"hover:shadow-lg hover:shadow-brand-500/10"}
            >
              <div className="flex justify-between items-start mb-4">
                <div
                  className={`p-2 rounded-lg ${
                    isPrimary ? "bg-brand-100" : "bg-neutral-50"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${
                      isPrimary
                        ? "text-brand-600"
                        : stat.color === "purple"
                        ? "text-purple-600"
                        : "text-orange-600"
                    }`}
                  />
                </div>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    isPrimary
                      ? "bg-brand-100 text-brand-600"
                      : "bg-green-50 text-green-600"
                  }`}
                >
                  {stat.trend}
                </span>
              </div>
              <div className="space-y-1">
                <h3 className="text-3xl font-bold text-neutral-900">
                  {stat.value}
                </h3>
                <p className="text-sm font-medium text-neutral-500">
                  {stat.label}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <motion.div
        variants={item}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* Left Column: Recent Activity (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Recruiter: Application Overview */}
          {user?.role === "recruiter" && data?.application_stats && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-neutral-500" />
                Application Overview
              </h2>
              <Card>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                    <div className="flex items-center gap-2 mb-2 text-blue-600">
                      <FileText className="w-4 h-4" />
                      <span className="text-sm font-medium">Applied</span>
                    </div>
                    <span className="text-2xl font-bold text-neutral-900">
                      {data.application_stats.applied || 0}
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-purple-50 border border-purple-100">
                    <div className="flex items-center gap-2 mb-2 text-purple-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-medium">Interviewing</span>
                    </div>
                    <span className="text-2xl font-bold text-neutral-900">
                      {data.application_stats.interviewing || 0}
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-green-50 border border-green-100">
                    <div className="flex items-center gap-2 mb-2 text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">Hired</span>
                    </div>
                    <span className="text-2xl font-bold text-neutral-900">
                      {data.application_stats.hired || 0}
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-red-50 border border-red-100">
                    <div className="flex items-center gap-2 mb-2 text-red-600">
                      <XCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">Rejected</span>
                    </div>
                    <span className="text-2xl font-bold text-neutral-900">
                      {data.application_stats.rejected || 0}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Recent Activity */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-neutral-500" />
              Recent Activity
            </h2>
            <Card className="divide-y divide-neutral-100" noPadding>
              {data?.activity.length === 0 ? (
                <div className="p-6 text-center text-neutral-500">
                  No recent activity
                </div>
              ) : (
                data?.activity.map((act) => (
                  <div
                    key={act.id}
                    className="p-4 flex items-center justify-between hover:bg-neutral-50 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-500 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors font-medium uppercase">
                        {act.user_avatar}
                      </div>
                      <div>
                        <p className="font-medium text-neutral-900">
                          {act.description}
                        </p>
                        <p className="text-xs text-neutral-500">{act.time}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-brand-500 transition-colors" />
                  </div>
                ))
              )}
            </Card>
          </div>
        </div>

        {/* Right Column: Top Jobs & Quick Actions (1/3 width) */}
        <div className="space-y-8">
          {/* Recruiter: Top Jobs */}
          {user?.role === "recruiter" &&
            data?.top_jobs &&
            data.top_jobs.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-neutral-900">Top Jobs</h2>
                <Card className="divide-y divide-neutral-100" noPadding>
                  {data.top_jobs.map((job) => (
                    <div
                      key={job.id}
                      className="p-4 hover:bg-neutral-50 transition-colors cursor-pointer"
                      onClick={() => navigate(`/jobs/${job.id}/applications`)}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-medium text-neutral-900 line-clamp-1">
                          {job.title}
                        </h4>
                        <Badge variant="secondary" className="text-xs">
                          {job.applicants} apps
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-xs text-neutral-500">
                        <span>{job.company}</span>
                        <span
                          className={
                            job.status === "active"
                              ? "text-green-600"
                              : "text-neutral-400"
                          }
                        >
                          {job.status}
                        </span>
                      </div>
                    </div>
                  ))}
                  <div className="p-3 text-center border-t border-neutral-100">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate("/my-jobs")}
                      className="text-xs w-full"
                    >
                      View All Jobs
                    </Button>
                  </div>
                </Card>
              </div>
            )}

          <div className="space-y-4">
            <h2 className="text-lg font-bold text-neutral-900">
              {user?.role === "recruiter"
                ? "Quick Actions"
                : "Recommended for you"}
            </h2>
            <Card className="p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

              <h3 className="text-xl font-bold mb-2 relative z-10 text-neutral-900">
                {user?.role === "recruiter"
                  ? "Boost your job posts"
                  : "Upgrade to Premium"}
              </h3>
              <p className="text-neutral-500 mb-6 relative z-10 max-w-xs">
                {user?.role === "recruiter"
                  ? "Get 3x more applicants by featuring your job listings on the homepage."
                  : "Stand out to recruiters with a verified badge and priority applications."}
              </p>
              <Button variant="primary" className="relative z-10 w-full">
                {user?.role === "recruiter" ? "Learn more" : "Get Premium"}
              </Button>
            </Card>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
