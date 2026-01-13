"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Upload } from "lucide-react";
import { JobCard } from "@/components/jobs/job-card";
import { JobFilters } from "@/components/jobs/job-filters";
import { JobDetailsPanel } from "@/components/jobs/job-details-panel";

// Mock Data
const MOCK_JOBS = [
    {
        id: "1",
        role: "Visual Designer",
        company: "Deloitte",
        location: "Chicago, IL",
        salary: "$57k - $62k / year",
        posted: "3 mins ago",
        experience: "3-5 Years",
        type: "Full Time",
    },
    {
        id: "2",
        role: "Product Designer",
        company: "Grubhub",
        location: "Chicago, IL",
        salary: "$44k - $52k / year",
        posted: "17 mins ago",
        experience: "3-5 Years",
        type: "Full Time",
    },
    {
        id: "3",
        role: "Designer",
        company: "Fray Design Group",
        location: "Chicago, IL",
        salary: "$14k per year",
        posted: "20 mins ago",
        experience: "0-1 Year",
        type: "Internship",
    },
    {
        id: "4",
        role: "UX Designer",
        company: "Mintel",
        location: "Chicago, IL",
        salary: "$49k - $51k per year",
        posted: "32 mins ago",
        experience: "6-7 Years",
        type: "Full Time",
    },
    {
        id: "5",
        role: "Senior Product Manager",
        company: "Slack Technologies",
        location: "New York (Remote)",
        salary: "$120k - $178k / Year",
        posted: "1 hour ago",
        experience: "Senior Level",
        type: "Full Time",
    },
];

export default function JobListingPage() {
    // Default to the first job selected
    const [selectedJob, setSelectedJob] = useState(MOCK_JOBS[4]);

    return (
        <main className="min-h-screen bg-[#F8F9FA] dark:bg-background">
            {/* Header Section */}
            <div className="bg-brand-primary text-white pt-10 pb-24 relative">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-4xl">
                        <h1 className="text-3xl md:text-4xl font-bold mb-2">Find your dream job</h1>
                        <p className="text-blue-100 mb-8">Browse thousands of job openings from top companies.</p>
                    </div>

                    {/* Floating Search Bar */}
                    <div className="w-full max-w-4xl bg-white dark:bg-card p-2 rounded-xl shadow-lg flex flex-col md:flex-row gap-2">
                        <div className="flex-1 relative border-b md:border-b-0 md:border-r border-gray-200 dark:border-border">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                            <Input
                                placeholder="Search job title, keywords or company"
                                className="pl-12 h-12 border-0 shadow-none focus-visible:ring-0 text-foreground bg-transparent"
                            />
                        </div>
                        <div className="flex-1 relative">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                            <Input
                                placeholder="Location"
                                className="pl-12 h-12 border-0 shadow-none focus-visible:ring-0 text-foreground bg-transparent"
                            />
                        </div>
                        <Button size="lg" className="h-12 px-8 rounded-lg text-white font-semibold text-base">
                            Search
                        </Button>
                    </div>
                </div>
            </div>

            {/* Main Content - Master-Detail Layout */}
            <div className="container mx-auto px-4 md:px-6 py-8 -mt-8 relative z-10">
                <div className="flex flex-col lg:flex-row gap-6 items-start">

                    {/* LEFT: Filters (20%) */}
                    <aside className="w-full lg:w-64 shrink-0 hidden lg:block sticky top-24">
                        <JobFilters />
                    </aside>

                    {/* CENTER: Job Feed (35-40%) */}
                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-bold text-lg">Recommended jobs <span className="text-muted-foreground font-normal text-sm ml-1">61,543</span></span>
                            <span className="text-sm text-muted-foreground">Sort by: <span className="font-bold text-foreground">Last updated</span></span>
                        </div>

                        <div className="space-y-3">
                            {MOCK_JOBS.map((job) => (
                                <JobCard
                                    key={job.id}
                                    job={job}
                                    isActive={selectedJob.id === job.id}
                                    onClick={() => setSelectedJob(job)}
                                />
                            ))}
                        </div>
                    </div>

                    {/* RIGHT: Job Details Panel (Remaining %) */}
                    <div className="hidden lg:block flex-1 min-w-0">
                        <JobDetailsPanel job={selectedJob} />
                    </div>
                </div>
            </div>
        </main>
    );
}
