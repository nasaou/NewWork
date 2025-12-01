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
            className="inline-flex items-center text-sm text-neutral-500 hover:text-brand-600 mb-2 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Jobs
          </Link>
          <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">
            Applicants
          </h1>
          <p className="text-neutral-500 mt-2">
            Reviewing candidates for{" "}
            <span className="font-medium text-neutral-900">
              {jobTitle || "Job Position"}
            </span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-neutral-100 text-neutral-600 px-3 py-1 rounded-full text-sm font-medium">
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
                          <h3 className="text-xl font-bold text-neutral-900">
                            {app.candidate.name}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-neutral-500 mt-1">
                            <Mail className="w-3.5 h-3.5" />
                            {app.candidate.email}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-neutral-500 mt-1">
                            <Calendar className="w-3.5 h-3.5" />
                            Applied:{" "}
                            {new Date(app.created_at).toLocaleDateString()}
                          </div>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-neutral-100">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-sm font-medium text-neutral-700">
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
                                  className="flex-1 gap-1.5 bg-red-50 text-red-600 hover:bg-red-100 border-red-200 shadow-none"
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
                              <div className="flex items-start gap-2 text-sm text-neutral-600">
                                <MapPin className="w-4 h-4 text-neutral-400 mt-0.5" />
                                <span>
                                  {profile.preferences.preferred_locations.join(
                                    ", "
                                  )}
                                </span>
                              </div>
                            )}
                          {(profile.preferences?.preferred_salary_min ||
                            profile.preferences?.preferred_salary_max) && (
                            <div className="flex items-center gap-2 text-sm text-neutral-600">
                              <DollarSign className="w-4 h-4 text-neutral-400" />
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
                        <div className="pt-6 border-t border-neutral-100">
                          <h4 className="text-sm font-semibold text-neutral-900 flex items-center gap-2 mb-3">
                            <Globe className="w-4 h-4 text-neutral-400" />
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
                    <div className="md:w-2/3 md:border-l md:border-neutral-100 md:pl-8 space-y-8">
                      {/* Summary */}
                      <div>
                        <h4 className="text-sm font-semibold text-neutral-900 flex items-center gap-2 mb-3">
                          <User className="w-4 h-4 text-neutral-400" />
                          Professional Summary
                        </h4>
                        <p className="text-sm text-neutral-600 leading-relaxed whitespace-pre-line">
                          {profile.summary || "No summary provided."}
                        </p>
                      </div>

                      {/* Skills */}
                      <div>
                        <h4 className="text-sm font-semibold text-neutral-900 flex items-center gap-2 mb-3">
                          <Award className="w-4 h-4 text-neutral-400" />
                          Key Skills
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {(profile.skills || []).map(
                            (skill: string, index: number) => (
                              <Badge
                                key={index}
                                variant="outline"
                                className="bg-neutral-50"
                              >
                                {skill}
                              </Badge>
                            )
                          )}
                          {(!profile.skills || profile.skills.length === 0) && (
                            <span className="text-sm text-neutral-400 italic">
                              No skills listed
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Experience */}
                      <div>
                        <h4 className="text-sm font-semibold text-neutral-900 flex items-center gap-2 mb-4">
                          <Briefcase className="w-4 h-4 text-neutral-400" />
                          Experience
                        </h4>
                        <div className="space-y-6 relative before:absolute before:left-[5px] before:top-2 before:bottom-0 before:w-0.5 before:bg-neutral-200">
                          {(profile.experience || []).map(
                            (exp: Experience, idx: number) => (
                              <div key={idx} className="relative pl-6">
                                <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-brand-200 border-2 border-white ring-1 ring-brand-500"></div>
                                <h5 className="font-medium text-neutral-900">
                                  {exp.title}
                                </h5>
                                <div className="text-sm text-neutral-600 mb-1">
                                  {exp.company} • {exp.startDate} -{" "}
                                  {exp.endDate}
                                </div>
                                {exp.description && (
                                  <p className="text-sm text-neutral-500 mt-2 whitespace-pre-line">
                                    {exp.description}
                                  </p>
                                )}
                              </div>
                            )
                          )}
                          {(!profile.experience ||
                            profile.experience.length === 0) && (
                            <p className="text-sm text-neutral-400 italic pl-6">
                              No experience listed
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Education */}
                      <div>
                        <h4 className="text-sm font-semibold text-neutral-900 flex items-center gap-2 mb-4">
                          <GraduationCap className="w-4 h-4 text-neutral-400" />
                          Education
                        </h4>
                        <div className="grid gap-4 sm:grid-cols-2">
                          {(profile.education || []).map(
                            (edu: Education, idx: number) => (
                              <div
                                key={idx}
                                className="p-4 rounded-lg border border-neutral-200 bg-neutral-50"
                              >
                                <h5 className="font-medium text-neutral-900">
                                  {edu.school}
                                </h5>
                                <p className="text-sm text-neutral-600">
                                  {edu.degree}
                                </p>
                                <p className="text-xs text-neutral-400 mt-1">
                                  Class of {edu.year}
                                </p>
                              </div>
                            )
                          )}
                          {(!profile.education ||
                            profile.education.length === 0) && (
                            <p className="text-sm text-neutral-400 italic">
                              No education listed
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Certificates */}
                      {profile.certificates &&
                        profile.certificates.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold text-neutral-900 flex items-center gap-2 mb-3">
                              <FileText className="w-4 h-4 text-neutral-400" />
                              Certificates
                            </h4>
                            <ul className="list-disc list-inside text-sm text-neutral-600 space-y-1">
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
          className="text-center py-16 bg-white rounded-xl border border-dashed border-neutral-300"
        >
          <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mx-auto mb-4 text-neutral-400">
            <User className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-medium text-neutral-900 mb-2">
            No applicants yet
          </h3>
          <p className="text-neutral-500 mb-6 max-w-md mx-auto">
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
