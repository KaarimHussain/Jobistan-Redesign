import Link from "next/link";
import Logo from "@/components/layout/logo";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen grid lg:grid-cols-2 bg-background">
            {/* Left Column - Form */}
            <div className="flex flex-col items-center justify-center p-8 lg:p-12 relative">
                <div className="w-full max-w-[420px] space-y-8">
                    <Link href="/" className="absolute top-8 left-8 lg:top-12 lg:left-12 opacity-80 hover:opacity-100 transition-opacity">
                        <Logo />
                    </Link>

                    {children}

                    <p className="text-center text-sm text-muted-foreground mt-8">
                        © 2025 Jobistan Global. Built for the future of work.
                    </p>
                </div>
            </div>

            {/* Right Column - Brand/Image */}
            <div className="hidden lg:flex flex-col items-center justify-center bg-muted/30 p-12 border-l border-border relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-primary/5"></div>
                <div className="relative z-10 max-w-lg text-center">
                    <h1 className="text-4xl font-bold text-foreground mb-6">
                        Discover the unseen <br /> <span className="text-brand-primary">tech talent.</span>
                    </h1>
                    <div className="relative">
                        <div className="text-9xl font-black text-brand-primary/5 absolute -top-20 -left-20 animate-pulse">
                            HIRE
                        </div>
                        <p className="text-xl text-muted-foreground relative z-10">
                            Join 500+ global companies hiring pre-vetted interns and juniors faster than ever before.
                        </p>
                    </div>
                </div>

                {/* Decorative Grid */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#008ae6_1px,transparent_1px)] [background-size:24px_24px]"></div>
            </div>
        </div>
    );
}
