import { Navbar } from "@/components/layout/navbar";

export default function HomeLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="relative min-h-screen bg-muted/10">
            <Navbar />
            <div className="pt-20">
                {children}
            </div>
        </div>
    );
}
