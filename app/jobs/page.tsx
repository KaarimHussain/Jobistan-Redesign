"use client";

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
        experience: "3 to 5 Years",
        type: "Full-Time",
    },
    {
        id: "2",
        role: "Product Designer",
        company: "Grubhub",
        location: "Chicago, IL",
        salary: "$44k - $52k / year",
        posted: "17 mins ago",
        experience: "3 to 5 Years",
        type: "Full-Time",
    },
    {
        id: "3",
        role: "Designer",
        company: "Fray Design Group, INC",
        location: "Chicago, IL",
        salary: "$14k per year",
        posted: "20 mins ago",
        experience: "0 to 1 Year",
        type: "Paid Internship",
    },
    {
        id: "4",
        role: "UX Designer",
        company: "Mintel",
        location: "Chicago, IL",
        salary: "$49k - $51k per year",
        posted: "32 mins ago",
        experience: "6 to 7 Years",
        type: "Full-Time",
    },
];

export default function JobListingPage() {
    return (
        <main className="min-h-screen bg-[#F5F7FA] dark:bg-background">
            {/* Header Section - Dark Blue */}
            <div className="bg-brand-primary text-white pt-16 pb-20 relative">
                <div className="container mx-auto px-4 md:px-6 text-start">
                    <div className="max-w-4xl w-full mx-auto">
                        <h1 className="text-4xl md:text-5xl font-bold">Find your dream job</h1>
                    </div>

                    {/* Floating Search Bar */}
                    <div className="absolute left-1/2 -bottom-8 -translate-x-1/2 w-full max-w-4xl px-4">
                        <div className="bg-white dark:bg-card p-2 rounded-xl shadow-lg flex flex-col md:flex-row gap-2">
                            <div className="flex-1 relative border-b md:border-b-0 md:border-r border-gray-200 dark:border-border">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                                <Input
                                    placeholder="Search job title, keywords or company"
                                    className="pl-12 h-14 border-0 shadow-none focus-visible:ring-0 text-foreground bg-transparent"
                                />
                            </div>
                            <div className="flex-1 relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                                <Input
                                    placeholder="Location"
                                    className="pl-12 h-14 border-0 shadow-none focus-visible:ring-0 text-foreground bg-transparent"
                                />
                            </div>
                            <Button size="lg" className="h-14 px-10 rounded-lg text-white font-semibold text-lg">
                                Search
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content - 3 Column Layout */}
            <div className="container mx-auto px-4 md:px-6 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative">

                    {/* LEFT: Filters (25%) */}
                    <aside className="hidden lg:block lg:col-span-3 sticky top-24">
                        <JobFilters />
                    </aside>

                    {/* CENTER: Job Feed (41%) */}
                    <div className="w-full lg:col-span-5">

                        {/* Resume Banner */}
                        <div className="bg-white dark:bg-card border border-blue-100 dark:border-border rounded-xl p-4 flex items-center gap-4 mb-8 shadow-sm hover:border-brand-primary dark:hover:border-brand-primary transition-colors cursor-pointer">
                            <div className="w-10 h-10 rounded-lg bg-brand-primary/20 text-brand-primary flex items-center justify-center shrink-0">
                                <Upload className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-foreground">Upload your resume</h3>
                                <p className="text-sm text-muted-foreground">We'll match you with the best jobs. Right job, Right away!</p>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mb-6">
                            <p className="text-sm text-muted-foreground font-medium"><span className="text-foreground">284</span> results found</p>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">Sort By:</span>
                                <span className="text-sm font-bold text-foreground">Date Posted</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {MOCK_JOBS.map((job) => (
                                <JobCard key={job.id} job={job} />
                            ))}
                        </div>

                    </div>

                    {/* RIGHT: Sidebar Widgets (33%) */}
                    <aside className="hidden lg:block lg:col-span-4 sticky top-24">
                        <JobDetailsPanel job={MOCK_JOBS[0]} />
                    </aside>
                </div>
            </div>
        </main>
    );
}