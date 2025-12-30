import Link from "next/link";
import { Twitter, Linkedin, Github } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-16 border-t border-gray-800">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="text-2xl font-bold mb-4 text-white">Jobistan</h2>
                        <p className="text-gray-400 max-w-sm mb-6">
                            The first global job board dedicated to connecting high-potential junior talent with verified tech companies.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand-primary transition-colors">
                                <Twitter className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand-primary transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand-primary transition-colors">
                                <Github className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold mb-6">Platform</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link href="#" className="hover:text-white transition-colors">For Employers</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Pricing</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Success Stories</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Talent Collective</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-6">Support</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link href="#" className="hover:text-white transition-colors">Help Center</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">© 2025 Jobistan Global. Built for the future of work.</p>
                    <p className="text-gray-600 text-xs">Designed with ❤️ for Builders.</p>
                </div>
            </div>
        </footer>
    );
}
