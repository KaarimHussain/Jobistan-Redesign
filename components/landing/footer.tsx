import Link from "next/link";
import { Twitter, Linkedin, Github, Facebook, Instagram } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-muted/20 border-t border-border pt-20 pb-8 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">

                {/* Links Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8 mb-16 text-sm">
                    <div>
                        <h4 className="font-bold text-brand-secondary dark:text-foreground mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
                            For Candidates
                        </h4>
                        <ul className="space-y-3 text-muted-foreground">
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Browse Jobs</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Talent Collective</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Success Stories</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Salary Guide</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-brand-secondary dark:text-foreground mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
                            For Employers
                        </h4>
                        <ul className="space-y-3 text-muted-foreground">
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Post a Job</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Browse Talent</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Pricing</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Hiring Guide</Link></li>
                        </ul>
                    </div>

                    {/* New Resources Column */}
                    <div>
                        <h4 className="font-bold text-brand-secondary dark:text-foreground mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
                            Resources
                        </h4>
                        <ul className="space-y-3 text-muted-foreground">
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Career Blog</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Developer Forum</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">API Documentation</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Community Guidelines</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-brand-secondary dark:text-foreground mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-brand-primary"></span>
                            Support
                        </h4>
                        <ul className="space-y-3 text-muted-foreground">
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Help Center</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-brand-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Social Icons - Centered */}
                <div className="flex justify-center gap-4 mb-16">
                    {[Twitter, Linkedin, Github, Facebook, Instagram].map((Icon, i) => (
                        <div key={i} className="p-3 bg-card rounded-full border border-border hover:border-brand-primary hover:text-brand-primary text-muted-foreground transition-all cursor-pointer shadow-sm hover:shadow-md">
                            <Icon className="w-5 h-5" />
                        </div>
                    ))}
                </div>

            </div>

            {/* BIG TEXT BRANDING */}
            <div className="w-full overflow-hidden leading-none select-none pointer-events-none">
                <h1 className="text-[18vw] md:text-[22vw] font-[900] text-center text-muted-foreground/10 tracking-tighter -mb-8 md:-mb-16">
                    JOBISTAN
                </h1>
            </div>

            {/* Bottom Bar */}
            <div className="container mx-auto px-4 md:px-6 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-muted-foreground">
                <p>© 2025 Jobistan Global. All rights reserved.</p>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    <span>All systems operational</span>
                </div>
            </div>
        </footer>
    );
}
