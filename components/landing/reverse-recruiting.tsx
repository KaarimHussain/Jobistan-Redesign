import { Button } from "@/components/ui/button";
import { User, Check } from "lucide-react";

export function ReverseRecruiting() {
    return (
        <section className="py-20 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
                    <div className="flex-1 space-y-6">
                        <h2 className="text-3xl md:text-5xl font-bold text-foreground">
                            Stop Applying. <br className="hidden md:block" />
                            <span className="text-brand-primary">Let Them Scout You.</span>
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Join the Jobistan Talent Collective. Your profile is hidden from the public, but visible to top recruiters who pay to meet you.
                        </p>
                        <Button size="lg">Join Talent Collective</Button>
                    </div>

                    <div className="flex-1 w-full max-w-md relative">
                        {/* Visual Abstract UI */}
                        <div className="bg-card rounded-2xl shadow-xl p-6 relative z-10 border border-border">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                                    <User className="w-8 h-8 text-muted-foreground" />
                                </div>
                                <div>
                                    <div className="h-4 w-32 bg-muted rounded mb-2"></div>
                                    <div className="h-3 w-24 bg-muted/50 rounded"></div>
                                </div>
                            </div>
                            <div className="space-y-3 mb-6">
                                <div className="h-2 w-full bg-muted/30 rounded"></div>
                                <div className="h-2 w-full bg-muted/30 rounded"></div>
                                <div className="h-2 w-3/4 bg-muted/30 rounded"></div>
                            </div>

                            {/* Floating Action Button */}
                            <div className="absolute -right-6 top-1/2 -translate-y-1/2 bg-brand-primary text-white p-4 rounded-lg shadow-lg flex items-center gap-3 animate-pulse">
                                <div className="bg-white/20 p-2 rounded-full">
                                    <Check className="w-4 h-4" />
                                </div>
                                <div>
                                    <div className="text-xs font-medium opacity-90">MicroSoft requested</div>
                                    <div className="text-sm font-bold">Interview</div>
                                </div>
                            </div>
                        </div>

                        {/* Decorative background elements */}
                        <div className="absolute top-4 -right-4 w-full h-full bg-brand-primary/5 rounded-2xl -z-10"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
