import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Input } from "../../components/ui/Input";
import {
  User,
  Briefcase,
  MapPin,
  CheckCircle,
  MessageSquare,
  ChevronLeft,
  Filter,
  ThumbsUp,
  ThumbsDown,
  Check,
} from "lucide-react";

interface MatchBreakdown {
  skills: {
    score: number;
    matches: string[];
    missing: string[];
    total_job_skills?: number;
    note?: string;
  };
  experience: {
    score: number;
    details: string;
  };
  location: {
    score: number;
    details: string;
  };
}

interface Match {
  candidate: {
    id: number;
    name: string;
    email: string;
    candidateProfile?: {
      summary: string;
      skills: string[];
      experience: any[];
      education: any[];
    };
    swipe_preference?: {
      preferred_salary_min?: number;
    };
  };
  score: number;
  breakdown: MatchBreakdown;
  status: string;
}

export const JobMatches = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [jobTitle, setJobTitle] = useState("");

  // Filters
  const [minScore, setMinScore] = useState(50);
  const [minSalary, setMinSalary] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    fetchMatches();
    fetchJobDetails();
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      const { data } = await api.get(`/jobs/${id}`);
      setJobTitle(data.title);
    } catch (error) {
      console.error("Failed to fetch job details", error);
    }
  };

  const fetchMatches = async () => {
    try {
      const { data } = await api.get(`/jobs/${id}/matches`);
      setMatches(data);
    } catch (error) {
      console.error("Failed to fetch matches", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (candidateId: number, status: string) => {
    try {
      await api.put(`/jobs/${id}/matches/${candidateId}`, { status });
      setMatches(
        matches.map((m) =>
          m.candidate.id === candidateId ? { ...m, status } : m
        )
      );
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const handleContact = async (candidateId: number) => {
    try {
      await handleStatusUpdate(candidateId, "contacted");
      // Initiate conversation
      const { data } = await api.post("/conversations/initiate", {
        candidate_id: candidateId,
        job_id: id,
      });
      navigate("/messages", { state: { conversationId: data.id } });
    } catch (error) {
      console.error("Failed to initiate conversation", error);
      alert("Failed to start conversation");
    }
  };

  const filteredMatches = matches.filter((match) => {
    if (match.score < minScore) return false;
    if (minSalary && match.candidate.swipe_preference?.preferred_salary_min) {
      if (
        match.candidate.swipe_preference.preferred_salary_min >
        parseInt(minSalary)
      ) {
        return false; // Candidate wants more than offered/filtered
      }
    }
    if (statusFilter !== "all" && match.status !== statusFilter) return false;
    return true;
  });

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <Button
            variant="ghost"
            className="mb-2 pl-0 hover:bg-transparent hover:text-brand-600"
            onClick={() => navigate("/my-jobs")}
            icon={<ChevronLeft className="w-4 h-4" />}
          >
            Back to Jobs
          </Button>
          <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">
            Top Candidates for {jobTitle}
          </h1>
          <p className="text-neutral-500 mt-2">
            AI-powered matches based on skills, experience, and preferences.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-4 space-y-6 sticky top-6">
            <div className="flex items-center gap-2 font-semibold text-neutral-900 pb-4 border-b border-neutral-100">
              <Filter className="w-4 h-4" />
              Filters
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-700">
                Minimum Match Score: {minScore}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={minScore}
                onChange={(e) => setMinScore(parseInt(e.target.value))}
                className="w-full accent-brand-600"
              />
            </div>

            <div className="space-y-2">
              <Input
                label="Max Candidate Salary Expectation"
                type="number"
                placeholder="e.g. 80000"
                value={minSalary}
                onChange={(e) => setMinSalary(e.target.value)}
              />
              <p className="text-xs text-neutral-500">
                Filter out candidates who expect more than this.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-700">
                Status
              </label>
              <select
                className="w-full rounded-lg border border-neutral-200 p-2 text-sm"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Candidates</option>
                <option value="new">New</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="contacted">Contacted</option>
                <option value="rejected">Rejected</option>
                <option value="hired">Hired</option>
              </select>
            </div>
          </Card>
        </div>

        {/* Matches List */}
        <div className="lg:col-span-3 space-y-6">
          {filteredMatches.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-neutral-200">
              <User className="w-12 h-12 text-neutral-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-neutral-900">
                No matches found
              </h3>
              <p className="text-neutral-500">
                Try adjusting your filters to see more candidates.
              </p>
            </div>
          ) : (
            filteredMatches.map((match) => (
              <Card
                key={match.candidate.id}
                className={`overflow-hidden transition-all ${
                  match.status === "rejected" ? "opacity-60 grayscale" : ""
                }`}
              >
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Left: Candidate Info */}
                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-neutral-900 flex items-center gap-2">
                          {match.candidate.name}
                          {match.status === "shortlisted" && (
                            <Badge variant="success">Shortlisted</Badge>
                          )}
                          {match.status === "contacted" && (
                            <Badge variant="brand">Contacted</Badge>
                          )}
                          {match.status === "hired" && (
                            <Badge variant="success">Hired</Badge>
                          )}
                        </h3>
                        <p className="text-sm text-neutral-500">
                          {match.candidate.email}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-2xl font-bold ${
                            match.score >= 80
                              ? "text-green-600"
                              : match.score >= 60
                              ? "text-brand-600"
                              : "text-yellow-600"
                          }`}
                        >
                          {match.score}%
                        </span>
                        <span className="text-xs font-medium text-neutral-500 uppercase tracking-wide">
                          Match
                        </span>
                      </div>
                    </div>

                    <p className="text-neutral-600 line-clamp-2">
                      {match.candidate.candidateProfile?.summary ||
                        "No summary provided."}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {match.breakdown.skills.matches.map((skill) => (
                        <Badge key={skill} variant="success">
                          {skill}
                        </Badge>
                      ))}
                      {match.breakdown.skills.missing
                        .slice(0, 3)
                        .map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="opacity-60"
                          >
                            Missing: {skill}
                          </Badge>
                        ))}
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-neutral-100 mt-4">
                      <Button
                        size="sm"
                        onClick={() => handleContact(match.candidate.id)}
                        icon={<MessageSquare className="w-4 h-4" />}
                        disabled={match.status === "rejected"}
                      >
                        Contact
                      </Button>
                      {match.status !== "shortlisted" &&
                        match.status !== "hired" &&
                        match.status !== "contacted" && (
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() =>
                              handleStatusUpdate(
                                match.candidate.id,
                                "shortlisted"
                              )
                            }
                            icon={<ThumbsUp className="w-4 h-4" />}
                          >
                            Shortlist
                          </Button>
                        )}
                      {match.status !== "rejected" &&
                        match.status !== "hired" && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-600 hover:bg-red-50"
                            onClick={() =>
                              handleStatusUpdate(match.candidate.id, "rejected")
                            }
                            icon={<ThumbsDown className="w-4 h-4" />}
                          >
                            Reject
                          </Button>
                        )}
                      {match.status === "shortlisted" && (
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() =>
                            handleStatusUpdate(match.candidate.id, "hired")
                          }
                          icon={<Check className="w-4 h-4" />}
                        >
                          Mark Hired
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Right: Match Breakdown */}
                  <div className="lg:w-72 bg-neutral-50 rounded-lg p-4 space-y-4 border border-neutral-100 text-sm">
                    <h4 className="font-semibold text-neutral-900 border-b border-neutral-200 pb-2">
                      Match Breakdown
                    </h4>

                    {/* Skills */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-neutral-600 flex items-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                          Skills
                        </span>
                        <span className="font-medium text-neutral-900">
                          {match.breakdown.skills.score} pts
                        </span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-1.5">
                        <div
                          className="bg-green-500 h-1.5 rounded-full"
                          style={{
                            width: `${
                              (match.breakdown.skills.score / 50) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Experience */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-neutral-600 flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5 text-blue-500" />
                          Experience
                        </span>
                        <span className="font-medium text-neutral-900">
                          {match.breakdown.experience.score} pts
                        </span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-1.5">
                        <div
                          className="bg-blue-500 h-1.5 rounded-full"
                          style={{
                            width: `${
                              (match.breakdown.experience.score / 30) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Location & Education */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-neutral-600 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-purple-500" />
                          Other
                        </span>
                        <span className="font-medium text-neutral-900">
                          {match.breakdown.location.score} pts
                        </span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-1.5">
                        <div
                          className="bg-purple-500 h-1.5 rounded-full"
                          style={{
                            width: `${
                              (match.breakdown.location.score / 20) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
