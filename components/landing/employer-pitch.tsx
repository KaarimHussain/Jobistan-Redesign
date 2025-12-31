import { Button } from "@/components/ui/button";

export function EmployerPitch() {
    return (
        <section className="py-16 bg-brand-light-blue/10 border-y border-brand-primary/10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-center md:text-left">
                        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                            Are you hiring Junior Talent?
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            Join 500+ global companies hiring pre-vetted interns and juniors faster.
                        </p>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-3">
                        <Button variant="brandHollow" size="lg" className="bg-background hover:bg-background/80 border-2">
                            Post a Job for Free
                        </Button>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Used by CTOs at startups and enterprises
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
