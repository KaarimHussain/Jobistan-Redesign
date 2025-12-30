import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    {/* Logo Placeholder */}
                    <span className="text-2xl font-bold text-brand-primary">Jobistan</span>
                </Link>
                <div className="hidden md:flex items-center gap-6">
                    <Link href="#" className="text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors">
                        For Employers
                    </Link>
                    <Link href="#" className="text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors">
                        Pricing
                    </Link>
                    <Link href="#" className="text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors">
                        Success Stories
                    </Link>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="#" className="hidden md:block text-sm font-medium text-gray-600 hover:text-gray-900">
                        Login
                    </Link>
                    <Button variant="brandHollow" size="sm">
                        Post a Job
                    </Button>
                </div>
            </div>
        </nav>
    );
}
