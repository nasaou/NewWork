import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import {
  X,
  Check,
  MapPin,
  Building2,
  DollarSign,
  Briefcase,
} from "lucide-react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  description: string;
  salary_min?: number;
  salary_max?: number;
  employment_type: string;
}

export const JobFeed = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [exitX, setExitX] = useState(0);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      const response = await api.get("/recommendations/jobs");
      setJobs(response.data);
    } catch (error) {
      console.error("Failed to fetch jobs", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSwipe = async (direction: "like" | "pass") => {
    const currentJob = jobs[currentIndex];
    if (!currentJob) return;

    if (direction === "like") setExitX(200);
    else setExitX(-200);

    // Small delay to allow animation to start before API call logic
    setTimeout(async () => {
      try {
        await api.post("/swipes", {
          job_id: currentJob.id,
          direction: direction,
        });
        setCurrentIndex((prev) => prev + 1);
        setExitX(0); // Reset
      } catch (error: any) {
        console.error("Failed to swipe", error);
        if (error.response?.data?.error_code === "PROFILE_INCOMPLETE") {
          const confirm = window.confirm(
            error.response.data.message +
              "\n\nWould you like to go to your profile now?"
          );
          if (confirm) {
            navigate("/profile");
          } else {
            // If they cancel, maybe just reset the card?
            // For now, we'll just reset exitX so it comes back
            setExitX(0);
          }
        } else {
          setExitX(0);
        }
      }
    }, 200);
  };

  const onDragEnd = (_event: any, info: PanInfo) => {
    if (info.offset.x > 100) {
      handleSwipe("like");
    } else if (info.offset.x < -100) {
      handleSwipe("pass");
    }
  };

  const currentJob = jobs[currentIndex];

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
      </div>
    );

  if (!currentJob) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6 text-neutral-500">
          <Briefcase className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-neutral-900">All caught up!</h2>
        <p className="text-neutral-500 mt-2">
          You've viewed all recommended jobs for now. Check back later.
        </p>
        <Button className="mt-6" onClick={() => navigate("/dashboard")}>
          Return to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto relative h-[calc(100vh-8rem)] min-h-[550px] flex flex-col">
      {/* Background Stack Card */}
      <div className="absolute inset-0 flex items-center justify-center z-0 opacity-40 scale-95 translate-y-5">
        <div className="w-full h-full bg-white border border-neutral-200 rounded-3xl shadow-sm"></div>
      </div>

      {/* Second Background Stack Card for more depth */}
      <div className="absolute inset-0 flex items-center justify-center z-0 opacity-20 scale-90 translate-y-8">
        <div className="w-full h-full bg-white border border-neutral-200 rounded-3xl shadow-sm"></div>
      </div>

      <div className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentJob.id}
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0, x: 0 }}
            exit={{
              x: exitX,
              opacity: 0,
              rotate: exitX > 0 ? 10 : -10,
              transition: { duration: 0.2 },
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={onDragEnd}
            className="h-full"
          >
            <Card
              className="h-full flex flex-col overflow-hidden border-neutral-200 shadow-2xl rounded-3xl ring-1 ring-black/5"
              noPadding
            >
              {/* Card Header */}
              <div className="relative p-6 pb-0">
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-brand-500/10 to-purple-500/10 z-0" />

                <div className="relative z-10 flex flex-col items-center text-center mb-6 mt-4">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 text-white flex items-center justify-center text-3xl font-bold shadow-lg mb-4 transform rotate-3">
                    {currentJob.company[0]}
                  </div>

                  <h2 className="text-3xl font-extrabold text-neutral-900 leading-tight mb-2">
                    {currentJob.title}
                  </h2>

                  <div className="flex items-center gap-2 text-neutral-500 font-medium text-lg">
                    <Building2 className="w-5 h-5" />
                    {currentJob.company}
                  </div>
                </div>

                <div className="relative z-10 flex flex-wrap justify-center gap-2 mb-6">
                  <Badge
                    variant="secondary"
                    className="px-3 py-1.5 text-sm bg-white/80 backdrop-blur-sm border border-neutral-200 shadow-sm"
                  >
                    <MapPin className="w-3.5 h-3.5 mr-1.5 text-red-500" />
                    {currentJob.location}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="px-3 py-1.5 text-sm bg-white/80 backdrop-blur-sm border border-neutral-200 shadow-sm capitalize"
                  >
                    <Briefcase className="w-3.5 h-3.5 mr-1.5 text-blue-500" />
                    {currentJob.employment_type}
                  </Badge>
                  {(currentJob.salary_min || currentJob.salary_max) && (
                    <Badge
                      variant="success"
                      className="px-3 py-1.5 text-sm shadow-sm bg-green-50 text-green-700 border-green-200"
                    >
                      <DollarSign className="w-3.5 h-3.5 mr-1 text-green-600" />
                      {currentJob.salary_min
                        ? `$${(currentJob.salary_min / 1000).toFixed(0)}k`
                        : ""}
                      {currentJob.salary_min && currentJob.salary_max
                        ? " - "
                        : ""}
                      {currentJob.salary_max
                        ? `$${(currentJob.salary_max / 1000).toFixed(0)}k`
                        : ""}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-8 py-2 custom-scrollbar">
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <span className="w-8 h-[1px] bg-neutral-300"></span>
                    Job Description
                    <span className="flex-1 h-[1px] bg-neutral-300"></span>
                  </h3>
                  <p className="text-neutral-600 leading-relaxed whitespace-pre-line text-base">
                    {currentJob.description}
                  </p>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 pb-8 bg-gradient-to-t from-white via-white to-transparent pt-10 grid grid-cols-2 gap-6 relative z-20">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => handleSwipe("pass")}
                  className="h-14 rounded-2xl border-2 border-neutral-200 text-neutral-500 hover:border-red-500 hover:text-red-500 hover:bg-red-50 transition-all duration-300 text-lg font-medium group"
                >
                  <X className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" />
                  Pass
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => handleSwipe("like")}
                  className="h-14 rounded-2xl bg-brand-600 hover:bg-brand-700 shadow-brand-500/30 text-lg font-medium group transform hover:-translate-y-1 transition-all duration-300"
                >
                  <Check className="w-6 h-6 mr-2 group-hover:scale-110  transition-transform" />
                  Apply
                </Button>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
