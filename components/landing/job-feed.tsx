import { Button } from "@/components/ui/button";
import { Clock, MapPin, DollarSign } from "lucide-react";

export function JobFeed() {
    const jobs = [
        {
            role: "React Native Intern",
            company: "TechFlow",
            location: "Remote (Global)",
            salary: "$20/hr",
            posted: "2h ago",
            tags: ["Mobile", "React"],
            urgent: true,
        },
        {
            role: "Junior Frontend Dev",
            company: "Creative Studio",
            location: "London, UK",
            salary: "£35k/yr",
            posted: "5h ago",
            tags: ["Frontend", "TypeScript"],
            urgent: false,
        },
        {
            role: "Backend Engineer (Entry)",
            company: "DataSystems",
            location: "Remote",
            salary: "$40k - $60k",
            posted: "1d ago",
            tags: ["Node.js", "Postgres"],
            urgent: false,
        },
        {
            role: "Product Design Intern",
            company: "UserFirst",
            location: "Berlin, DE",
            salary: "Paid",
            posted: "1d ago",
            tags: ["UI/UX", "Figma"],
            urgent: false,
        },
    ];

    return (
        <section className="py-20 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-foreground mb-2">Trending Roles Right Now</h2>
                        <p className="text-muted-foreground">Fresh opportunities added every hour.</p>
                    </div>
                    <Button variant="link" className="text-brand-primary hidden md:inline-flex">
                        View all jobs &rarr;
                    </Button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {jobs.map((job, index) => (
                        <div key={index} className="bg-card p-6 rounded-xl border border-border hover:shadow-lg hover:border-brand-primary/30 transition-all cursor-pointer group relative overflow-hidden">
                            {job.urgent && (
                                <div className="absolute top-0 right-0 bg-destructive text-white text-xs font-bold px-2 py-1 rounded-bl-lg">
                                    URGENT
                                </div>
                            )}
                            <div className="mb-4">
                                <h3 className="font-bold text-lg text-foreground group-hover:text-brand-primary transition-colors">{job.role}</h3>
                                <p className="text-sm text-muted-foreground">{job.company}</p>
                            </div>

                            <div className="space-y-2 mb-6">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <MapPin className="w-4 h-4 text-muted-foreground/70" />
                                    {job.location}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <DollarSign className="w-4 h-4 text-muted-foreground/70" />
                                    {job.salary}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Clock className="w-4 h-4 text-muted-foreground/70" />
                                    {job.posted}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {job.tags.map(tag => (
                                    <span key={tag} className="text-xs font-medium bg-muted text-muted-foreground px-2.5 py-1 rounded-full">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Button variant="outline" className="w-full">
                        View all jobs
                    </Button>
                </div>
            </div>
        </section>
    );
}
