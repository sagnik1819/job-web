import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Briefcase, MapPin, Building2, Bookmark, Bell, ChevronRight, Filter, Sparkles, Globe, Users, ArrowUpRight, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const jobsData = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova",
    location: "Kolkata",
    type: "Remote",
    experience: "Fresher",
    salary: "₹4-6 LPA",
    tags: ["React", "JavaScript", "Tailwind"],
    source: "LinkedIn",
    featured: true,
  },
  {
    id: 2,
    title: "Java Developer",
    company: "CodeSphere",
    location: "Bengaluru",
    type: "Hybrid",
    experience: "1-3 Years",
    salary: "₹6-10 LPA",
    tags: ["Java", "Spring Boot", "MySQL"],
    source: "Naukri",
    featured: true,
  },
  {
    id: 3,
    title: "Backend Developer",
    company: "DataCraft",
    location: "Pune",
    type: "On-site",
    experience: "Fresher",
    salary: "₹5-8 LPA",
    tags: ["Node.js", "Express", "MongoDB"],
    source: "Indeed",
    featured: false,
  },
  {
    id: 4,
    title: "Data Analyst",
    company: "InsightLoop",
    location: "Remote",
    type: "Remote",
    experience: "0-2 Years",
    salary: "₹4-7 LPA",
    tags: ["Excel", "SQL", "Power BI"],
    source: "Foundit",
    featured: false,
  },
  {
    id: 5,
    title: "UI/UX Designer",
    company: "PixelMint",
    location: "Hyderabad",
    type: "Hybrid",
    experience: "Fresher",
    salary: "₹4-6 LPA",
    tags: ["Figma", "Wireframing", "Prototype"],
    source: "LinkedIn",
    featured: true,
  },
  {
    id: 6,
    title: "Full Stack Developer",
    company: "Buildora",
    location: "Chennai",
    type: "Remote",
    experience: "2-4 Years",
    salary: "₹8-14 LPA",
    tags: ["React", "Node.js", "PostgreSQL"],
    source: "Naukri",
    featured: false,
  },
];

const roles = [
  "All Roles",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Java Developer",
  "Data Analyst",
  "UI/UX Designer",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08 },
  }),
};

const floatingDots = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  duration: 4 + Math.random() * 4,
}));

export default function RoleHireFrontend() {
  const [searchTerm, setSearchTerm] = useState("");
  const [role, setRole] = useState("All Roles");
  const [jobType, setJobType] = useState("All");

  const filteredJobs = useMemo(() => {
    return jobsData.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesRole = role === "All Roles" || job.title === role;
      const matchesType = jobType === "All" || job.type === jobType;

      return matchesSearch && matchesRole && matchesType;
    });
  }, [searchTerm, role, jobType]);

  const featuredJobs = jobsData.filter((job) => job.featured);

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <div className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(99,102,241,0.18),_transparent_28%),radial-gradient(circle_at_left,_rgba(34,197,94,0.12),_transparent_22%),linear-gradient(to_bottom,_#020617,_#0f172a)]" />

        {floatingDots.map((dot) => (
          <motion.div
            key={dot.id}
            className="absolute h-2 w-2 rounded-full bg-white/10"
            style={{ left: dot.left, top: dot.top }}
            animate={{ y: [0, -12, 0], opacity: [0.25, 0.75, 0.25] }}
            transition={{ duration: dot.duration, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}

        <header className="relative z-10 border-b border-white/10 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/10 p-2 shadow-lg shadow-indigo-500/10">
                <Briefcase className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-wide">RoleHire</h1>
                <p className="text-xs text-slate-300">One place. Many job platforms.</p>
              </div>
            </div>

            <nav className="hidden items-center gap-6 md:flex text-sm text-slate-200">
              <a href="#features" className="transition hover:text-white">Features</a>
              <a href="#jobs" className="transition hover:text-white">Jobs</a>
              <a href="#how-it-works" className="transition hover:text-white">How it works</a>
            </nav>

            <div className="flex items-center gap-3">
              <Button variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10">Login</Button>
              <Button className="rounded-xl bg-white text-slate-950 hover:bg-slate-200">Get Started</Button>
            </div>
          </div>
        </header>

        <section className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pt-20">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <Badge className="mb-5 border-0 bg-indigo-500/15 px-4 py-1.5 text-indigo-200">
              <Sparkles className="mr-2 h-4 w-4" />
              Smart job discovery across multiple platforms
            </Badge>

            <motion.h2
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl"
            >
              Find the right job based on <span className="text-indigo-400">your role</span>, skills, and goals.
            </motion.h2>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg"
            >
              A modern job search frontend that collects listings from different websites into one clean dashboard. Search by role, filter by type, save jobs, and jump to the original source.
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:grid-cols-[1.3fr_0.8fr_0.7fr_auto]"
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search jobs, skills, companies"
                  className="h-12 border-white/10 bg-slate-900/70 pl-10 text-white placeholder:text-slate-400"
                />
              </div>

              <Select value={role} onValueChange={setRole}>
                <SelectTrigger className="h-12 border-white/10 bg-slate-900/70 text-white">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((item) => (
                    <SelectItem key={item} value={item}>{item}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={jobType} onValueChange={setJobType}>
                <SelectTrigger className="h-12 border-white/10 bg-slate-900/70 text-white">
                  <SelectValue placeholder="Job type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="Remote">Remote</SelectItem>
                  <SelectItem value="Hybrid">Hybrid</SelectItem>
                  <SelectItem value="On-site">On-site</SelectItem>
                </SelectContent>
              </Select>

              <Button className="h-12 rounded-xl bg-indigo-500 px-6 hover:bg-indigo-400">
                Search
              </Button>
            </motion.div>

            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-8 flex flex-wrap gap-3"
            >
              {[
                "Frontend",
                "Java",
                "Remote",
                "Internship",
                "Data Analyst",
              ].map((item) => (
                <Badge key={item} className="rounded-full bg-white/10 px-4 py-2 text-slate-200 hover:bg-white/15">
                  {item}
                </Badge>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -left-10 top-10 h-32 w-32 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl" />

            <Card className="relative overflow-hidden rounded-[2rem] border-white/10 bg-white/5 shadow-2xl shadow-indigo-950/40 backdrop-blur-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-300">Live overview</p>
                    <h3 className="mt-1 text-2xl font-bold">Your smart job dashboard</h3>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-3">
                    <Bell className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Jobs found", value: "12.4k+", icon: Briefcase },
                    { label: "Platforms", value: "15+", icon: Globe },
                    { label: "Active users", value: "8.2k", icon: Users },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.12 }}
                      className="rounded-2xl border border-white/10 bg-slate-900/60 p-4"
                    >
                      <item.icon className="mb-3 h-5 w-5 text-indigo-300" />
                      <p className="text-2xl font-bold">{item.value}</p>
                      <p className="mt-1 text-sm text-slate-400">{item.label}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 space-y-4">
                  {featuredJobs.slice(0, 3).map((job, index) => (
                    <motion.div
                      key={job.id}
                      initial={{ opacity: 0, x: 25 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.15 }}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{job.title}</p>
                          <Badge className="bg-emerald-500/15 text-emerald-200">{job.type}</Badge>
                        </div>
                        <p className="mt-1 text-sm text-slate-400">{job.company} • {job.location}</p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-slate-300" />
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>
      </div>

      <section id="features" className="mx-auto max-w-7xl px-6 py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto max-w-2xl text-center"
        >
          <Badge className="mb-4 bg-white/10 text-slate-200">Platform features</Badge>
          <h3 className="text-3xl font-bold sm:text-4xl">Everything a modern job platform needs</h3>
          <p className="mt-4 text-slate-400">
            This frontend is designed for role-based search, multi-platform connection, personalized discovery, and a clean user experience.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              icon: Search,
              title: "Role-based job search",
              text: "Search jobs by role, skills, company, or keyword with smooth filtering.",
            },
            {
              icon: Filter,
              title: "Smart filters",
              text: "Remote, hybrid, fresher, salary, and location filters in one dashboard.",
            },
            {
              icon: Bookmark,
              title: "Save and track",
              text: "Bookmark jobs and build your own personalized shortlist easily.",
            },
            {
              icon: Bell,
              title: "Job alerts",
              text: "Get updates for new jobs that match your selected role and preferences.",
            },
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              variants={fadeUp}
            >
              <Card className="h-full rounded-3xl border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.07]">
                <CardContent className="p-6">
                  <div className="mb-5 inline-flex rounded-2xl bg-indigo-500/15 p-3 text-indigo-300">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h4 className="text-xl font-semibold">{feature.title}</h4>
                  <p className="mt-3 leading-7 text-slate-400">{feature.text}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="jobs" className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge className="mb-3 bg-white/10 text-slate-200">Live listings</Badge>
            <h3 className="text-3xl font-bold">Recommended jobs</h3>
            <p className="mt-2 text-slate-400">Showing results based on your search and selected filters.</p>
          </div>
          <p className="text-sm text-slate-400">{filteredJobs.length} jobs found</p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {filteredJobs.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
            >
              <Card className="group rounded-3xl border-white/10 bg-white/5 transition duration-300 hover:border-indigo-400/30 hover:bg-white/[0.07]">
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-xl font-bold">{job.title}</h4>
                        {job.featured && (
                          <Badge className="bg-amber-500/15 text-amber-200">
                            <Star className="mr-1 h-3.5 w-3.5" /> Featured
                          </Badge>
                        )}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-400">
                        <span className="flex items-center gap-1"><Building2 className="h-4 w-4" /> {job.company}</span>
                        <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
                        <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {job.experience}</span>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-200">
                      {job.salary}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge className="bg-indigo-500/15 text-indigo-200">{job.type}</Badge>
                    <Badge className="bg-emerald-500/15 text-emerald-200">{job.source}</Badge>
                    {job.tags.map((tag) => (
                      <Badge key={tag} className="bg-white/10 text-slate-200">{tag}</Badge>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button className="rounded-xl bg-white text-slate-950 hover:bg-slate-200">
                      Apply now <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                    <Button variant="outline" className="rounded-xl border-white/15 bg-white/5 text-white hover:bg-white/10">
                      <Bookmark className="mr-2 h-4 w-4" /> Save
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <Badge className="mb-4 bg-white/10 text-slate-200">How it works</Badge>
            <h3 className="text-3xl font-bold sm:text-4xl">Simple flow for users</h3>
            <div className="mt-8 space-y-5">
              {[
                "Choose your job role or search by skills.",
                "Filter jobs from connected platforms.",
                "Save, compare, and open the original source to apply.",
              ].map((step, i) => (
                <motion.div
                  key={step}
                  custom={i}
                  variants={fadeUp}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 font-bold text-indigo-300">
                    {i + 1}
                  </div>
                  <p className="pt-2 text-slate-300">{step}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/8 to-white/5 p-8"
          >
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              <p className="text-sm text-slate-400">Why this frontend is useful</p>
              <h4 className="mt-2 text-2xl font-bold">Built for real-world scale</h4>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  "Animated UI for better user engagement",
                  "Easy API integration with job platforms",
                  "Reusable job cards and search components",
                  "Clean structure for future backend connection",
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold">RoleHire</p>
            <p className="text-sm text-slate-400">Find jobs from multiple websites in one place.</p>
          </div>
          <div className="flex gap-4 text-sm text-slate-400">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
