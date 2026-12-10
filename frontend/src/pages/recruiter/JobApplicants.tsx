import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../lib/api";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import {
  CheckCircle,
  XCircle,
  User,
  Mail,
  Calendar,
  Award,
  ChevronLeft,
  Briefcase,
  GraduationCap,
  Globe,
  FileText,
  MapPin,
  DollarSign,
} from "lucide-react";
import { motion } from "framer-motion";

interface Experience {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface Education {
  id: string;
  school: string;
  degree: string;
  year: string;
}

interface Preferences {
  preferred_salary_min?: number;
  preferred_salary_max?: number;
  remote_preference?: boolean;
  preferred_locations?: string[];
}

interface CandidateProfile {
  summary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  certificates: string[];
  languages: string[];
  preferences: Preferences;
}

interface Applicant {
  id: number;
  name: string;
  email: string;
  candidate_profile: CandidateProfile;
}

interface Application {
  id: number;
  status: string;
  created_at: string;
  candidate: Applicant;
  profile_snapshot: CandidateProfile;
}

export const JobApplicants = () => {
  const { id } = useParams<{ id: string }>();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [jobTitle, setJobTitle] = useState("");

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const [appsRes, jobRes] = await Promise.all([
          api.get(`/jobs/${id}/applications`),
          api.get(`/jobs/${id}`),
        ]);
        setApplications(appsRes.data);
        setJobTitle(jobRes.data.title);
      } catch (error) {
        console.error("Failed to fetch applicants", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, [id]);

  const handleStatusUpdate = async (applicationId: number, status: string) => {
    try {
      await api.put(`/applications/${applicationId}`, { status });
      setApplications(
        applications.map((app) =>
          app.id === applicationId ? { ...app, status } : app
        )
      );
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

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

  // Helper to get profile data (prefer snapshot, fallback to current profile)
  const getProfile = (app: Application) => {
    return app.profile_snapshot || app.candidate.candidate_profile || {};
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
      </div>
    );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <Link
            to="/my-jobs"
            className="inline-flex items-center text-sm text-muted hover:text-brand-600 mb-2 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Jobs
          </Link>
          <h1 className="text-3xl font-bold text-ink tracking-tight">
            Applicants
          </h1>
          <p className="text-muted mt-2">
            Reviewing candidates for{" "}
            <span className="font-medium text-ink">
              {jobTitle || "Job Position"}
            </span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-surface-2 text-ink-soft px-3 py-1 rounded-full text-sm font-medium">
            Total: {applications.length}
          </span>
        </div>
      </div>

      {applications.length > 0 ? (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-6"
        >
          {applications.map((app) => {
            const profile = getProfile(app);

            return (
              <motion.div key={app.id} variants={item}>
                <Card className="overflow-hidden">
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Left Column: Basic Info & Status */}
                    <div className="md:w-1/3 space-y-6">
                      {/* Header Info */}
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-2xl shrink-0">
                          {app.candidate.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-ink">
                            {app.candidate.name}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-muted mt-1">
                            <Mail className="w-3.5 h-3.5" />
                            {app.candidate.email}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted mt-1">
                            <Calendar className="w-3.5 h-3.5" />
                            Applied:{" "}
                            {new Date(app.created_at).toLocaleDateString()}
                          </div>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-line">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-sm font-medium text-ink-soft">
                            Status
                          </span>
                          <Badge
                            variant={
                              app.status === "applied"
                                ? "secondary"
                                : app.status === "interviewing" ||
                                  app.status === "shortlisted"
                                ? "brand"
                                : app.status === "hired" ||
                                  app.status === "contacted"
                                ? "success"
                                : "warning"
                            }
                          >
                            {app.status}
                          </Badge>
                        </div>

                        <div className="flex gap-2 mb-4">
                          {app.status !== "hired" &&
                            app.status !== "rejected" && (
                              <>
                                <Button
                                  variant="primary"
                                  size="sm"
                                  className="flex-1 gap-1.5 bg-green-600 hover:bg-green-700 border-transparent"
                                  onClick={() =>
                                    handleStatusUpdate(app.id, "shortlisted")
                                  }
                                >
                                  <CheckCircle className="w-4 h-4" />
                                  Shortlist
                                </Button>
                                <Button
                                  variant="danger"
                                  size="sm"
                                  className="flex-1 gap-1.5 bg-danger-50 text-danger-600 hover:bg-danger-50 border-red-200 shadow-none"
                                  onClick={() =>
                                    handleStatusUpdate(app.id, "rejected")
                                  }
                                >
                                  <XCircle className="w-4 h-4" />
                                  Reject
                                </Button>
                              </>
                            )}
                          {app.status === "shortlisted" && (
                            <Button
                              variant="primary"
                              size="sm"
                              className="w-full gap-1.5"
                              onClick={() =>
                                handleStatusUpdate(app.id, "hired")
                              }
                            >
                              <Award className="w-4 h-4" />
                              Mark Hired
                            </Button>
                          )}
                        </div>

                        {/* Quick Stats / Preferences */}
                        <div className="space-y-3">
                          {profile.preferences?.preferred_locations &&
                            profile.preferences.preferred_locations.length >
                              0 && (
                              <div className="flex items-start gap-2 text-sm text-ink-soft">
                                <MapPin className="w-4 h-4 text-muted mt-0.5" />
                                <span>
                                  {profile.preferences.preferred_locations.join(
                                    ", "
                                  )}
                                </span>
                              </div>
                            )}
                          {(profile.preferences?.preferred_salary_min ||
                            profile.preferences?.preferred_salary_max) && (
                            <div className="flex items-center gap-2 text-sm text-ink-soft">
                              <DollarSign className="w-4 h-4 text-muted" />
                              <span>
                                {profile.preferences.preferred_salary_min
                                  ? `$${profile.preferences.preferred_salary_min.toLocaleString()}`
                                  : ""}
                                {profile.preferences.preferred_salary_min &&
                                profile.preferences.preferred_salary_max
                                  ? " - "
                                  : ""}
                                {profile.preferences.preferred_salary_max
                                  ? `$${profile.preferences.preferred_salary_max.toLocaleString()}`
                                  : ""}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Languages */}
                      {profile.languages && profile.languages.length > 0 && (
                        <div className="pt-6 border-t border-line">
                          <h4 className="text-sm font-semibold text-ink flex items-center gap-2 mb-3">
                            <Globe className="w-4 h-4 text-muted" />
                            Languages
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {profile.languages.map(
                              (lang: string, idx: number) => (
                                <Badge key={idx} variant="secondary">
                                  {lang}
                                </Badge>
                              )
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right Column: Detailed Profile */}
                    <div className="md:w-2/3 md:border-l md:border-line md:pl-8 space-y-8">
                      {/* Summary */}
                      <div>
                        <h4 className="text-sm font-semibold text-ink flex items-center gap-2 mb-3">
                          <User className="w-4 h-4 text-muted" />
                          Professional Summary
                        </h4>
                        <p className="text-sm text-ink-soft leading-relaxed whitespace-pre-line">
                          {profile.summary || "No summary provided."}
                        </p>
                      </div>

                      {/* Skills */}
                      <div>
                        <h4 className="text-sm font-semibold text-ink flex items-center gap-2 mb-3">
                          <Award className="w-4 h-4 text-muted" />
                          Key Skills
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {(profile.skills || []).map(
                            (skill: string, index: number) => (
                              <Badge
                                key={index}
                                variant="outline"
                                className="bg-paper"
                              >
                                {skill}
                              </Badge>
                            )
                          )}
                          {(!profile.skills || profile.skills.length === 0) && (
                            <span className="text-sm text-muted italic">
                              No skills listed
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Experience */}
                      <div>
                        <h4 className="text-sm font-semibold text-ink flex items-center gap-2 mb-4">
                          <Briefcase className="w-4 h-4 text-muted" />
                          Experience
                        </h4>
                        <div className="space-y-6 relative before:absolute before:left-[5px] before:top-2 before:bottom-0 before:w-0.5 before:bg-surface-2">
                          {(profile.experience || []).map(
                            (exp: Experience, idx: number) => (
                              <div key={idx} className="relative pl-6">
                                <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-brand-200 border-2 border-white ring-1 ring-brand-500"></div>
                                <h5 className="font-medium text-ink">
                                  {exp.title}
                                </h5>
                                <div className="text-sm text-ink-soft mb-1">
                                  {exp.company} • {exp.startDate} -{" "}
                                  {exp.endDate}
                                </div>
                                {exp.description && (
                                  <p className="text-sm text-muted mt-2 whitespace-pre-line">
                                    {exp.description}
                                  </p>
                                )}
                              </div>
                            )
                          )}
                          {(!profile.experience ||
                            profile.experience.length === 0) && (
                            <p className="text-sm text-muted italic pl-6">
                              No experience listed
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Education */}
                      <div>
                        <h4 className="text-sm font-semibold text-ink flex items-center gap-2 mb-4">
                          <GraduationCap className="w-4 h-4 text-muted" />
                          Education
                        </h4>
                        <div className="grid gap-4 sm:grid-cols-2">
                          {(profile.education || []).map(
                            (edu: Education, idx: number) => (
                              <div
                                key={idx}
                                className="p-4 rounded-lg border border-line bg-paper"
                              >
                                <h5 className="font-medium text-ink">
                                  {edu.school}
                                </h5>
                                <p className="text-sm text-ink-soft">
                                  {edu.degree}
                                </p>
                                <p className="text-xs text-muted mt-1">
                                  Class of {edu.year}
                                </p>
                              </div>
                            )
                          )}
                          {(!profile.education ||
                            profile.education.length === 0) && (
                            <p className="text-sm text-muted italic">
                              No education listed
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Certificates */}
                      {profile.certificates &&
                        profile.certificates.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold text-ink flex items-center gap-2 mb-3">
                              <FileText className="w-4 h-4 text-muted" />
                              Certificates
                            </h4>
                            <ul className="list-disc list-inside text-sm text-ink-soft space-y-1">
                              {profile.certificates.map(
                                (cert: string, idx: number) => (
                                  <li key={idx}>{cert}</li>
                                )
                              )}
                            </ul>
                          </div>
                        )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16 bg-surface rounded-xl border border-dashed border-line"
        >
          <div className="w-16 h-16 bg-paper rounded-full flex items-center justify-center mx-auto mb-4 text-muted">
            <User className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-medium text-ink mb-2">
            No applicants yet
          </h3>
          <p className="text-muted mb-6 max-w-md mx-auto">
            Candidates will appear here once they apply to your job posting.
            Share your job link to attract more talent.
          </p>
          <Link to="/my-jobs">
            <Button variant="outline">Return to My Jobs</Button>
          </Link>
        </motion.div>
      )}
    </div>
  );
};
