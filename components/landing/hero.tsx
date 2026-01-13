import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export function Hero() {
    return (
        <section className="pt-32 pb-16 md:pt-48 md:pb-32 bg-linear-to-b from-brand-light-blue/5 to-background dark:from-brand-primary/10 dark:to-background min-h-screen flex items-center justify-center">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground mb-6">
                    Launch Your <span className="text-brand-primary">Global Tech Career</span>.
                    <br className="hidden md:block" /> Zero Experience Required.
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    The only job board dedicated to Interns and Junior Developers. Get hired by verified global companies without the spam.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                    <Link href="/jobs">
                        <Button size="lg" className="h-12 px-8 text-base">
                            Find a Job (Free)
                        </Button>
                    </Link>
                    <Button variant="outline" size="lg" className="h-12 px-8 text">
                        Post a Job
                    </Button>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-brand-primary" />
                    <span>Joined by 5,000+ Developers this week.</span>
                </div>
            </div>
        </section>
    );
}
