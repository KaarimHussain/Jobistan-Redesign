export function SocialProof() {
    const companies = [
        { name: "Vercel" },
        { name: "Neon" },
        { name: "Systems Ltd" },
        { name: "Devsinc" },
        { name: "Educative" },
        { name: "ArbitSoft" },
    ];

    return (
        <section className="py-12 border-b border-border bg-card">
            <div className="container mx-auto px-4 md:px-6">
                <p className="text-center text-sm font-semibold text-muted-foreground mb-8 uppercase tracking-wider">
                    Trusted by teams hiring juniors at:
                </p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    {companies.map((company) => (
                        <div key={company.name} className="text-xl md:text-2xl font-bold text-muted-foreground hover:text-foreground">
                            {company.name}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
