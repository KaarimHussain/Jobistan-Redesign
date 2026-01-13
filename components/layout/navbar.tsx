import Link from "next/link";
import { Button } from "@/components/ui/button";
import Logo from "./logo";
import { ModeToggle } from "@/components/mode-toggle";
import { Menu } from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"

export function Navbar() {
    const navLinks = [
        { href: "jobs", label: "Jobs" },
        { href: "#", label: "Companies" },
        { href: "#", label: "Resources" },
    ];

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
            <div className="container mx-auto px-4 md:px-6 h-19 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 hover:opacity-75 transition-opacity">
                    <Logo />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-brand-primary transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/auth/login" className="hidden md:block text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                        Login
                    </Link>
                    <Link href="/auth/signup" className="hidden md:block">
                        <Button variant="default" size="sm">
                            Sign Up
                        </Button>
                    </Link>
                    <ModeToggle />

                    {/* Mobile Navigation */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden">
                                <Menu className="w-5 h-5" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                            <div className="flex flex-col gap-6 mt-8">
                                <Link href="/" className="flex items-center gap-2 mb-4">
                                    <Logo />
                                </Link>
                                <div className="flex flex-col gap-4 border-y py-5">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.label}
                                            href={link.href}
                                            className="text-3xl font-medium text-foreground hover:text-brand-primary transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                </div>
                                {/* <div className="h-px bg-border my-2" /> */}
                                <div className="flex flex-col gap-4">
                                    <Link href="/auth/login">
                                        <Button variant={"secondary"} className="w-full">
                                            Login
                                        </Button>
                                    </Link>
                                    <Link href="/auth/signup">
                                        <Button className="w-full">
                                            Sign Up
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </nav>
    );
}
