export function Testimonials() {
    const testimonials = [
        {
            text: "I got my first remote role in London while sitting in Karachi. Jobistan changed my life.",
            author: "Sarah A.",
            role: "Frontend Dev",
            initials: "SA"
        },
        {
            text: "Finally, a job board that doesn't ask for 5 years of experience for an internship.",
            author: "Ahmed K.",
            role: "CS Student",
            initials: "AK"
        },
        {
            text: "The reverse recruiting feature is insane. I didn't apply to a single job and got hired.",
            author: "John D.",
            role: "Junior Backend",
            initials: "JD"
        }
    ];

    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="text-3xl font-bold text-center mb-16 text-foreground">
                    Don't just take our word for it.
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={i} className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold text-lg">
                                    {t.initials}
                                </div>
                                <div>
                                    <div className="font-bold text-foreground">{t.author}</div>
                                    <div className="text-sm text-muted-foreground">{t.role}</div>
                                </div>
                            </div>
                            <p className="text-muted-foreground italic">
                                "{t.text}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
