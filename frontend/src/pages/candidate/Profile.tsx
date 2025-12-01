import { useEffect, useState } from "react";
import api from "../../lib/api";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import {
  Plus,
  Trash2,
  Save,
  X,
  Briefcase,
  GraduationCap,
  Award,
  Globe,
  DollarSign,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

interface ProfileData {
  summary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  certificates: string[];
  languages: string[];
  preferences: Preferences;
}

export const CandidateProfile = () => {
  const [profile, setProfile] = useState<ProfileData>({
    summary: "",
    skills: [],
    experience: [],
    education: [],
    certificates: [],
    languages: [],
    preferences: {},
  });

  // Temporary inputs for array fields
  const [newSkill, setNewSkill] = useState("");
  const [newLanguage, setNewLanguage] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get("/me/profile");
      if (response.data) {
        const data = response.data;
        setProfile({
          summary: data.summary || "",
          skills: data.skills || [],
          experience: data.experience || [],
          education: data.education || [],
          certificates: data.certificates || [],
          languages: data.languages || [],
          preferences: data.preferences || {},
        });
      }
    } catch (error) {
      console.error("Failed to fetch profile", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put("/me/profile", profile);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update profile", error);
    } finally {
      setSaving(false);
    }
  };

  // Generic Array Helpers
  const addArrayItem = (
    key: "skills" | "languages" | "certificates",
    value: string
  ) => {
    if (!value.trim()) return;
    setProfile((prev) => ({ ...prev, [key]: [...prev[key], value.trim()] }));
  };

  const removeArrayItem = (
    key: "skills" | "languages" | "certificates",
    index: number
  ) => {
    setProfile((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== index),
    }));
  };

  // Complex Array Helpers
  const addExperience = () => {
    setProfile((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: Date.now().toString(),
          title: "",
          company: "",
          startDate: "",
          endDate: "",
          description: "",
        },
      ],
    }));
  };

  const addEducation = () => {
    setProfile((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: Date.now().toString(),
          school: "",
          degree: "",
          year: "",
        },
      ],
    }));
  };

  const updateExperience = (
    index: number,
    field: keyof Experience,
    value: string
  ) => {
    const newExp = [...profile.experience];
    newExp[index] = { ...newExp[index], [field]: value };
    setProfile({ ...profile, experience: newExp });
  };

  const updateEducation = (
    index: number,
    field: keyof Education,
    value: string
  ) => {
    const newEdu = [...profile.education];
    newEdu[index] = { ...newEdu[index], [field]: value };
    setProfile({ ...profile, education: newEdu });
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto pb-20 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">
            My Profile
          </h1>
          <p className="text-neutral-500 mt-2">
            Manage your professional identity and CV sections.
          </p>
        </div>
        <div className="flex gap-3">
          {isEditing ? (
            <>
              <Button
                variant="ghost"
                onClick={() => {
                  setIsEditing(false);
                  fetchProfile();
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                isLoading={saving}
                icon={<Save className="w-4 h-4" />}
              >
                Save Changes
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
          )}
        </div>
      </div>

      {/* Summary Block */}
      <Card className="group relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-brand-500" />
        <h2 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
            <Briefcase className="w-4 h-4" />
          </span>
          Professional Summary
        </h2>
        {isEditing ? (
          <textarea
            value={profile.summary}
            onChange={(e) =>
              setProfile({ ...profile, summary: e.target.value })
            }
            className="w-full min-h-[120px] p-4 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-900 focus:ring-2 focus:ring-brand-500 focus:outline-none transition-shadow resize-none"
            placeholder="Tell us about your professional journey..."
          />
        ) : (
          <p className="text-neutral-700 leading-relaxed whitespace-pre-wrap">
            {profile.summary || (
              <span className="text-neutral-500 italic">
                No summary provided yet.
              </span>
            )}
          </p>
        )}
      </Card>

      {/* Job Preferences */}
      <Card>
        <h2 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <DollarSign className="w-4 h-4" />
          </span>
          Job Preferences
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Minimum Annual Salary Expectation
            </label>
            {isEditing ? (
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-neutral-500">
                  $
                </span>
                <Input
                  type="number"
                  value={profile.preferences.preferred_salary_min || ""}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      preferences: {
                        ...profile.preferences,
                        preferred_salary_min: parseInt(e.target.value) || 0,
                      },
                    })
                  }
                  className="pl-6"
                  placeholder="e.g. 50000"
                />
              </div>
            ) : (
              <p className="text-neutral-900 font-medium">
                {profile.preferences.preferred_salary_min
                  ? `$${profile.preferences.preferred_salary_min.toLocaleString()}`
                  : "Not specified"}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-1">
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Remote Work
              </label>
              {isEditing ? (
                <div className="flex items-center gap-2 mt-2">
                  <input
                    type="checkbox"
                    id="remote_pref"
                    checked={profile.preferences.remote_preference || false}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        preferences: {
                          ...profile.preferences,
                          remote_preference: e.target.checked,
                        },
                      })
                    }
                    className="w-4 h-4 text-brand-600 rounded border-neutral-300 focus:ring-brand-500"
                  />
                  <label
                    htmlFor="remote_pref"
                    className="text-sm text-neutral-600"
                  >
                    I am open to remote work
                  </label>
                </div>
              ) : (
                <Badge
                  variant={
                    profile.preferences.remote_preference
                      ? "success"
                      : "secondary"
                  }
                >
                  {profile.preferences.remote_preference
                    ? "Open to Remote"
                    : "On-site Only"}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Skills & Languages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skills */}
        <Card>
          <h2 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </span>
            Skills
          </h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {profile.skills.map((skill, i) => (
              <Badge
                key={i}
                variant="brand"
                className="pl-2 pr-1 py-1 flex items-center gap-1"
              >
                {skill}
                {isEditing && (
                  <button
                    onClick={() => removeArrayItem("skills", i)}
                    className="hover:bg-brand-200 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </Badge>
            ))}
            {profile.skills.length === 0 && !isEditing && (
              <span className="text-neutral-500 italic text-sm">
                No skills added.
              </span>
            )}
          </div>
          {isEditing && (
            <div className="flex gap-2">
              <Input
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Add a skill..."
                className="h-8 text-sm"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addArrayItem("skills", newSkill);
                    setNewSkill("");
                  }
                }}
              />
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  addArrayItem("skills", newSkill);
                  setNewSkill("");
                }}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}
        </Card>

        {/* Languages */}
        <Card>
          <h2 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
              <Globe className="w-4 h-4" />
            </span>
            Languages
          </h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {profile.languages.map((lang, i) => (
              <Badge
                key={i}
                variant="success"
                className="pl-2 pr-1 py-1 flex items-center gap-1"
              >
                {lang}
                {isEditing && (
                  <button
                    onClick={() => removeArrayItem("languages", i)}
                    className="hover:bg-success-200 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </Badge>
            ))}
            {profile.languages.length === 0 && !isEditing && (
              <span className="text-neutral-500 italic text-sm">
                No languages added.
              </span>
            )}
          </div>
          {isEditing && (
            <div className="flex gap-2">
              <Input
                value={newLanguage}
                onChange={(e) => setNewLanguage(e.target.value)}
                placeholder="Add a language..."
                className="h-8 text-sm"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addArrayItem("languages", newLanguage);
                    setNewLanguage("");
                  }
                }}
              />
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  addArrayItem("languages", newLanguage);
                  setNewLanguage("");
                }}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}
        </Card>
      </div>

      {/* Experience Section */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-neutral-900">
            Work Experience
          </h2>
          {isEditing && (
            <Button
              size="sm"
              variant="secondary"
              onClick={addExperience}
              icon={<Plus className="w-4 h-4" />}
            >
              Add Position
            </Button>
          )}
        </div>

        <AnimatePresence>
          {profile.experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="group hover:shadow-lg transition-shadow duration-300">
                {isEditing ? (
                  <div className="space-y-4 relative">
                    <button
                      onClick={() =>
                        setProfile((prev) => ({
                          ...prev,
                          experience: prev.experience.filter(
                            (e) => e.id !== exp.id
                          ),
                        }))
                      }
                      className="absolute -top-2 -right-2 p-2 text-neutral-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Job Title"
                        value={exp.title}
                        onChange={(e) =>
                          updateExperience(index, "title", e.target.value)
                        }
                      />
                      <Input
                        label="Company"
                        value={exp.company}
                        onChange={(e) =>
                          updateExperience(index, "company", e.target.value)
                        }
                      />
                      <Input
                        label="Start Date"
                        type="date"
                        value={exp.startDate}
                        onChange={(e) =>
                          updateExperience(index, "startDate", e.target.value)
                        }
                      />
                      <Input
                        label="End Date"
                        type="date"
                        value={exp.endDate}
                        onChange={(e) =>
                          updateExperience(index, "endDate", e.target.value)
                        }
                      />
                    </div>
                    <textarea
                      value={exp.description}
                      onChange={(e) =>
                        updateExperience(index, "description", e.target.value)
                      }
                      className="w-full min-h-[100px] p-3 rounded-lg bg-neutral-50 border border-neutral-200 text-sm text-neutral-900 focus:ring-2 focus:ring-brand-500 focus:outline-none resize-none"
                      placeholder="Describe your responsibilities and achievements..."
                    />
                  </div>
                ) : (
                  <div className="relative pl-4 border-l-2 border-brand-100">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-lg text-neutral-900">
                          {exp.title}
                        </h3>
                        <p className="text-brand-600 font-medium">
                          {exp.company}
                        </p>
                      </div>
                      <div className="text-sm text-neutral-500 bg-neutral-100 px-2 py-1 rounded-md">
                        {exp.startDate} — {exp.endDate || "Present"}
                      </div>
                    </div>
                    <p className="text-neutral-600 text-sm leading-relaxed whitespace-pre-wrap">
                      {exp.description}
                    </p>
                  </div>
                )}
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>

        {profile.experience.length === 0 && (
          <Card className="bg-neutral-50 border-dashed border-neutral-300 flex flex-col items-center justify-center py-12 text-center">
            <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center mb-3 text-neutral-400">
              <Briefcase className="w-6 h-6" />
            </div>
            <p className="text-neutral-500 font-medium">
              No work experience added yet
            </p>
            {isEditing && (
              <p className="text-sm text-neutral-500 mt-1">
                Click "Add Position" to get started
              </p>
            )}
          </Card>
        )}
      </section>

      {/* Education Section */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-neutral-900">Education</h2>
          {isEditing && (
            <Button
              size="sm"
              variant="secondary"
              onClick={addEducation}
              icon={<Plus className="w-4 h-4" />}
            >
              Add Education
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence>
            {profile.education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="h-full flex flex-col justify-center relative group">
                  {isEditing ? (
                    <div className="space-y-3">
                      <button
                        onClick={() =>
                          setProfile((prev) => ({
                            ...prev,
                            education: prev.education.filter(
                              (e) => e.id !== edu.id
                            ),
                          }))
                        }
                        className="absolute top-2 right-2 p-1.5 text-neutral-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <Input
                        label="School"
                        value={edu.school}
                        onChange={(e) =>
                          updateEducation(index, "school", e.target.value)
                        }
                      />
                      <Input
                        label="Degree"
                        value={edu.degree}
                        onChange={(e) =>
                          updateEducation(index, "degree", e.target.value)
                        }
                      />
                      <Input
                        label="Year"
                        value={edu.year}
                        onChange={(e) =>
                          updateEducation(index, "year", e.target.value)
                        }
                      />
                    </div>
                  ) : (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-neutral-900">
                          {edu.school}
                        </h3>
                        <p className="text-neutral-600 text-sm">{edu.degree}</p>
                        <p className="text-neutral-400 text-xs mt-1">
                          {edu.year}
                        </p>
                      </div>
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {profile.education.length === 0 && (
          <Card className="bg-neutral-50 border-dashed border-neutral-300 flex flex-col items-center justify-center py-8 text-center">
            <p className="text-neutral-500 font-medium">
              No education history added
            </p>
          </Card>
        )}
      </section>
    </div>
  );
};
