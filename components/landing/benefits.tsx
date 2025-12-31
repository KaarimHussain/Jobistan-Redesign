import { Shield, Zap, MessageCircle } from "lucide-react";

export function Benefits() {
    const benefits = [
        {
            icon: Shield,
            title: "Verified Jobs Only",
            description: "We manually vet every company. No ghost jobs, no scams.",
        },
        {
            icon: Zap,
            title: "One-Click Apply",
            description: "Upload your resume once. Apply to 50+ global roles in seconds.",
        },
        {
            icon: MessageCircle,
            title: "Direct WhatsApp Chat",
            description: "Skip the email black hole. Chat directly with hiring managers.",
        },
    ];

    return (
        <section className="py-20 bg-background text-foreground">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="p-8 rounded-2xl border border-border hover:border-brand-primary/20 hover:shadow-lg transition-all duration-300 group bg-card">
                            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
                                <benefit.icon className="w-6 h-6 text-brand-primary group-hover:text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {benefit.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
