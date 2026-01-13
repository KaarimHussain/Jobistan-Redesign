import { Button } from "@/components/ui/button";
import { Bookmark, MapPin, Building2, Clock, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface JobCardProps {
    job: {
        id: string;
        role: string;
        company: string;
        location: string;
        salary: string;
        posted: string;
        tags?: string[];
        logo?: string;
        type: string;
        experience: string;
    };
    isActive?: boolean;
    onClick?: () => void;
}

export function JobCard({ job, isActive, onClick }: JobCardProps) {
    return (
        <div
            onClick={onClick}
            className={cn(
                "group bg-card p-5 rounded-xl border transition-all duration-200 cursor-pointer relative",
                isActive
                    ? "border-brand-primary ring-1 ring-brand-primary shadow-sm bg-brand-primary/2"
                    : "border-border/60 hover:border-brand-primary/30 hover:shadow-sm"
            )}
        >
            <div className="flex justify-between items-start mb-3">
                <div className="flex gap-4">
                    {/* Logo */}
                    <div className="w-12 h-12 shrink-0 rounded-lg bg-white border border-border flex items-center justify-center text-xl font-bold text-gray-700 shadow-sm">
                        {job.company.charAt(0)}
                    </div>
                    <div>
                        {/* Title - Professional and Clear */}
                        <h3 className={cn(
                            "font-bold text-lg transition-colors mb-1 line-clamp-1",
                            isActive ? "text-brand-primary" : "text-foreground group-hover:text-brand-primary"
                        )}>
                            {job.role}
                        </h3>
                        {/* Company & Location */}
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                                <Building2 className="w-3.5 h-3.5 text-muted-foreground/70" />
                                {job.company}
                            </span>
                            <span className="text-border">|</span>
                            <span className="flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-muted-foreground/70" />
                                {job.location}
                            </span>
                        </div>
                    </div>
                </div>
                {/* Save Button */}
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-brand-primary">
                    <Bookmark className="w-5 h-5" />
                </Button>
            </div>

            {/* Salary - Strong but integrated */}
            <div className="mb-4 pl-16">
                <p className="font-semibold text-foreground">
                    {job.salary}
                </p>
            </div>

            {/* Tags Row - Clean & Neutral */}
            <div className="flex flex-wrap gap-2 mb-4 pl-16">
                <Badge variant="outline" className="font-medium text-muted-foreground border-border bg-transparent hover:bg-muted/50 rounded-md px-2.5 py-0.5">
                    {job.type}
                </Badge>
                <Badge variant="outline" className="font-medium text-muted-foreground border-border bg-transparent hover:bg-muted/50 rounded-md px-2.5 py-0.5">
                    {job.experience}
                </Badge>
                <Badge variant="outline" className="font-medium hover:bg-muted/50 rounded-md px-2.5 py-0.5 text-brand-primary border-brand-primary/20 bg-brand-primary/5">
                    Remote
                </Badge>
            </div>

            {/* Footer - Posted Time */}
            <div className="flex items-center justify-end border-t border-border/40 pt-3 mt-2">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Posted {job.posted}</span>
                </div>
            </div>
        </div>
    );
}
