import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import {
  CheckCircle,
  XCircle,
  User,
  Mail,
  Award,
  Briefcase,
  GraduationCap,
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

interface User {
  id: number;
  name: string;
  email: string;
  candidate_profile: CandidateProfile;
}

interface Job {
  id: number;
  title: string;
  location: string;
  type: string;
}

interface ShortlistedCandidate {
  id: number; // Match ID
  job_id: number;
  candidate_id: number;
  status: string;
  created_at: string;
  updated_at: string;
  job: Job;
  candidate: User;
}

export const ShortlistedCandidates = () => {
  const [candidates, setCandidates] = useState<ShortlistedCandidate[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const { data } = await api.get("/recruiter/shortlisted");
        setCandidates(data);
      } catch (error) {
        console.error("Failed to fetch shortlisted candidates", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, []);

  const handleContact = async (candidateId: number, jobId: number) => {
    try {
      // First get application ID to update status
      const appRes = await api.get(
        `/jobs/${jobId}/candidates/${candidateId}/application`
      );
      const applicationId = appRes.data.id;

      // Update status to contacted
      await api.put(`/applications/${applicationId}`, {
        status: "contacted",
      });

      // Initiate conversation
      const { data } = await api.post("/conversations/initiate", {
        candidate_id: candidateId,
        job_id: jobId,
      });
      navigate("/messages", { state: { conversationId: data.id } });
    } catch (error) {
      console.error("Failed to initiate conversation", error);
      alert("Failed to start conversation");
    }
  };

  const handleStatusUpdate = async (
    matchId: number,
    jobId: number,
    candidateId: number,
    status: string
  ) => {
    try {
      // We need to update the application status.
      // But we don't have the application ID here directly on the match object easily unless we fetch it.
      // However, we can use the endpoint that updates by job and candidate if we had one,
      // OR we can rely on the fact that we might need to update the JobMatch directly if that's what we are displaying.
      // BUT, the previous code in JobApplicants.tsx updates /applications/{id}.
      // The backend ApplicationController::update updates the application AND the job match.
      // So we should find the application ID.
      // Or, we can add an endpoint to update status by job+candidate, or just update the JobMatch?
      // If we only update JobMatch, the Application status might get out of sync if we don't handle it.
      // ApplicationController line 69 says "Also update JobMatch if it exists".
      // So we should ideally update the Application.
      // Let's fetch the application ID first? Or assume we can find it.
      // Actually, let's just use a new endpoint or the existing one if we can get the ID.
      // For now, let's try to find the application ID.
      // The `shortlistedCandidates` endpoint returns JobMatch with candidate and job.
      // It doesn't seem to return the application ID.
      // Let's modify the backend to return application_id in the JobMatch or fetch it.
      // OR, simpler: We can just call the update on the JobMatch if we have a controller for it?
      // No, we want to trigger the logic in ApplicationController that closes the job if hired.
      // So we MUST go through ApplicationController.
      // Let's use the endpoint `showByJobAndCandidate` to get the application ID, then update it.

      const appRes = await api.get(
        `/jobs/${jobId}/candidates/${candidateId}/application`
      );
      const applicationId = appRes.data.id;

      await api.put(`/applications/${applicationId}`, { status });

      setCandidates(
        candidates.map((c) => (c.id === matchId ? { ...c, status } : c))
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
          <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">
            Shortlisted Candidates
          </h1>
          <p className="text-neutral-500 mt-2">
            Manage your shortlisted candidates across all jobs
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-brand-100 text-brand-600 px-3 py-1 rounded-full text-sm font-medium">
            Total: {candidates.length}
          </span>
        </div>
      </div>

      {candidates.length > 0 ? (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-6"
        >
          {candidates.map((match) => {
            const profile = match.candidate.candidate_profile || {};

            return (
              <motion.div key={match.id} variants={item}>
                <Card className="overflow-hidden">
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Left Column: Basic Info & Status */}
                    <div className="md:w-1/3 space-y-6">
                      {/* Header Info */}
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-2xl shrink-0">
                          {match.candidate.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-neutral-900">
                            {match.candidate.name}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-neutral-500 mt-1">
                            <Mail className="w-3.5 h-3.5" />
                            {match.candidate.email}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-neutral-500 mt-1">
                            <Briefcase className="w-3.5 h-3.5" />
                            For:{" "}
                            <Link
                              to={`/jobs/${match.job.id}`}
                              className="text-brand-600 hover:underline"
                            >
                              {match.job.title}
                            </Link>
                          </div>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-neutral-100">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-sm font-medium text-neutral-700">
                            Status
                          </span>
                          <Badge variant="brand">{match.status}</Badge>
                        </div>

                        <div className="flex gap-2 mb-4">
                          {match.status === "hired" ? (
                            <div className="w-full p-2 bg-green-50 border border-green-200 rounded-md flex items-center justify-center gap-2 text-green-700 font-medium">
                              <CheckCircle className="w-5 h-5" />
                              Hired
                            </div>
                          ) : match.status === "rejected" ? (
                            <div className="w-full p-2 bg-red-50 border border-red-200 rounded-md flex items-center justify-center gap-2 text-red-700 font-medium">
                              <XCircle className="w-5 h-5" />
                              Rejected
                            </div>
                          ) : (
                            <>
                              <Button
                                variant="primary"
                                size="sm"
                                className="flex-1 gap-1.5 bg-green-600 hover:bg-green-700 border-transparent"
                                onClick={() =>
                                  handleStatusUpdate(
                                    match.id,
                                    match.job.id,
                                    match.candidate.id,
                                    "hired"
                                  )
                                }
                              >
                                <CheckCircle className="w-4 h-4" />
                                Mark Hired
                              </Button>
                              <Button
                                variant="danger"
                                size="sm"
                                className="flex-1 gap-1.5 bg-red-50 text-red-600 hover:bg-red-100 border-red-200 shadow-none"
                                onClick={() =>
                                  handleStatusUpdate(
                                    match.id,
                                    match.job.id,
                                    match.candidate.id,
                                    "rejected"
                                  )
                                }
                              >
                                <XCircle className="w-4 h-4" />
                                Reject
                              </Button>
                            </>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full gap-1.5"
                            onClick={() =>
                              handleContact(match.candidate.id, match.job.id)
                            }
                          >
                            Message Candidate
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Profile Details */}
                    <div className="md:w-2/3 border-l border-neutral-100 pl-0 md:pl-8 space-y-6">
                      {/* Summary */}
                      {profile.summary && (
                        <div>
                          <h4 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                            <User className="w-4 h-4" /> About
                          </h4>
                          <p className="text-neutral-600 leading-relaxed">
                            {profile.summary}
                          </p>
                        </div>
                      )}

                      {/* Experience */}
                      {profile.experience && profile.experience.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <Briefcase className="w-4 h-4" /> Experience
                          </h4>
                          <div className="space-y-4">
                            {profile.experience.map((exp) => (
                              <div
                                key={exp.id}
                                className="relative pl-4 border-l-2 border-neutral-100"
                              >
                                <div className="font-medium text-neutral-900">
                                  {exp.title}
                                </div>
                                <div className="text-sm text-neutral-500 mb-1">
                                  {exp.company} • {exp.startDate} -{" "}
                                  {exp.endDate}
                                </div>
                                <p className="text-sm text-neutral-600">
                                  {exp.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Skills */}
                      {profile.skills && profile.skills.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <Award className="w-4 h-4" /> Skills
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {profile.skills.map((skill, index) => (
                              <span
                                key={index}
                                className="px-2.5 py-1 bg-neutral-100 text-neutral-700 rounded-md text-sm font-medium"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Education */}
                      {profile.education && profile.education.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <GraduationCap className="w-4 h-4" /> Education
                          </h4>
                          <div className="space-y-3">
                            {profile.education.map((edu) => (
                              <div
                                key={edu.id}
                                className="flex justify-between items-start"
                              >
                                <div>
                                  <div className="font-medium text-neutral-900">
                                    {edu.school}
                                  </div>
                                  <div className="text-sm text-neutral-500">
                                    {edu.degree}
                                  </div>
                                </div>
                                <div className="text-sm text-neutral-400">
                                  {edu.year}
                                </div>
                              </div>
                            ))}
                          </div>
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
        <div className="text-center py-12 bg-neutral-50 rounded-lg border border-neutral-100">
          <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
            <User className="w-8 h-8 text-neutral-400" />
          </div>
          <h3 className="text-lg font-medium text-neutral-900">
            No shortlisted candidates
          </h3>
          <p className="text-neutral-500 mt-1 max-w-sm mx-auto">
            Candidates you shortlist will appear here. Go to your jobs to review
            applicants.
          </p>
          <Link to="/my-jobs">
            <Button className="mt-4" variant="outline">
              View Jobs
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};
