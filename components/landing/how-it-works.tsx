import { UserCircle, BadgeCheck, Rocket } from "lucide-react";

export function HowItWorks() {
    const steps = [
        {
            icon: UserCircle,
            title: "Create Your Smart Profile",
            description: "Upload your PDF resume. Our AI extracts your skills and builds your profile instantly.",
        },
        {
            icon: BadgeCheck,
            title: "Get Verified",
            description: "Pass a basic skills check to get a 'Verified Talent' badge that recruiters trust.",
        },
        {
            icon: Rocket,
            title: "Get Hired Globally",
            description: "Apply with one click or let companies send interview requests directly to you.",
        },
    ];

    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Your Journey to a Global Remote Job.
                    </h2>
                    <div className="h-1 w-20 bg-brand-primary mx-auto rounded-full"></div>
                </div>

                <div className="relative grid md:grid-cols-3 gap-8">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-border -z-10"></div>

                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center text-center group">
                            <div className="w-24 h-24 bg-background border-4 border-muted rounded-full flex items-center justify-center mb-6 group-hover:border-brand-primary/20 transition-colors duration-300 relative">
                                <div className="w-16 h-16 bg-brand-light-blue/20 rounded-full flex items-center justify-center text-brand-primary">
                                    <step.icon className="w-8 h-8" />
                                </div>
                                {/* Step Number Badge */}
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center font-bold border-4 border-background">
                                    {index + 1}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                            <p className="text-muted-foreground max-w-xs leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
