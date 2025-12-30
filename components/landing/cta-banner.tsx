import { Button } from "@/components/ui/button";

export function CTABanner() {
    return (
        <section className="py-24 bg-brand-primary relative overflow-hidden">
            {/* Background Patterns */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

            <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                    Stop dreaming about a <br className="hidden md:block" /> global tech career. Start building it.
                </h2>
                <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                    Create your free profile today and get noticed by recruiters tomorrow.
                </p>

                <div className="flex flex-col items-center gap-4">
                    <Button variant="secondary" size="lg" className="h-14 px-10 text-lg font-bold shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1">
                        Join Jobistan Now (Free)
                    </Button>
                    <p className="text-sm text-blue-200">
                        No credit card required. Takes 2 minutes.
                    </p>
                </div>
            </div>
        </section>
    );
}
