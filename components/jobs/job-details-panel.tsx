import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Bookmark,
    Briefcase,
    Building2,
    DollarSign,
    MapPin,
    Share2,
    MoreVertical,
    Users,
    ListCheck,
    Flag
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";

interface JobDetailsPanelProps {
    job: any; // Using any for mock flexibility, ideally defined interface
}

export function JobDetailsPanel({ job }: JobDetailsPanelProps) {
    if (!job) return (
        <div className="h-full flex items-center justify-center bg-white dark:bg-card border border-border rounded-xl p-8 text-center text-muted-foreground">
            Select a job to view details
        </div>
    );

    return (
        <div className="bg-white dark:bg-card border border-border rounded-xl overflow-hidden shadow-sm h-[calc(100vh-140px)] sticky top-24 flex flex-col">
            {/* Header / Top Section */}
            <div className="p-6 border-b border-border/50">
                <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-bold text-foreground pr-4">{job.role}</h2>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical className="w-5 h-5 text-muted-foreground" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem><Share2 className="w-4 h-4 mr-2" /> Share</DropdownMenuItem>
                            <DropdownMenuItem><Flag className="w-4 h-4 mr-2" /> Report</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div className="mb-6">
                    <div className="text-sm font-medium text-foreground mb-1">
                        {job.company} <span className="text-muted-foreground font-normal">· {job.location} · {job.posted} · 796 applicants</span>
                    </div>
                </div>

                <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-sm text-foreground">
                        <Briefcase className="w-4 h-4 text-muted-foreground" />
                        <span>{job.type} · {job.experience || "Entry level"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span>1-10 employees · Staffing and Recruiting</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <span>{job.salary}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground">
                        <ListCheck className="w-4 h-4 text-muted-foreground" />
                        <span>Skills: User Interface Design, E-Commerce, +8 more</span>
                    </div>
                </div>

                <div className="flex gap-3">
                    <Button className="bg-brand-primary hover:bg-brand-primary-hover text-white font-semibold px-6">
                        Apply now
                    </Button>
                    <Button variant="outline" className="border-brand-primary text-brand-primary hover:bg-brand-primary/5 font-semibold">
                        Save job
                    </Button>
                </div>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
                <h3 className="font-bold text-lg mb-3">About the job</h3>
                <div className="text-sm text-muted-foreground space-y-4 leading-relaxed">
                    <p>
                        At {job.company}, we believe that the future of work is remote. We specialize in helping our highly-skilled, global specialist talent community around the world, connect with innovative companies looking scale their global teams quickly and cost-effectively.
                    </p>

                    <h4 className="font-bold text-foreground text-sm mt-6 mb-2">The Role</h4>
                    <p>
                        We are currently hiring a passionate, user-centered UI/UX Designer to join a collaborative and innovative team to create visually stunning and highly functional digital experiences.
                    </p>

                    <h4 className="font-bold text-foreground text-sm mt-6 mb-2">Responsibilities</h4>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>Conduct user research and translate findings into design capabilities.</li>
                        <li>Create wireframes, storyboards, user flows, process flows and site maps.</li>
                        <li>Design graphic user interface elements, like menus, tabs and widgets.</li>
                        <li>Build page navigation buttons and search fields.</li>
                    </ul>

                    <h4 className="font-bold text-foreground text-sm mt-6 mb-2">Requirements</h4>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>Proven work experience as a UI/UX Designer or similar role.</li>
                        <li>Portfolio of design projects.</li>
                        <li>Knowledge of wireframe tools (e.g. Wireframe.cc and InVision).</li>
                        <li>Up-to-date knowledge of design software like Adobe Illustrator and Photoshop.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
