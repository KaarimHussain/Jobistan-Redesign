import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Github, Briefcase, User } from "lucide-react";

export default function SignupPage() {
    return (
        <div className="w-full">
            <div className="flex flex-col space-y-2 text-center mb-6">
                <h1 className="text-2xl font-semibold tracking-tight">Create an account</h1>
                <p className="text-sm text-muted-foreground">
                    Join thousands of others building the future.
                </p>
            </div>

            <Tabs defaultValue="candidate" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="candidate" className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        I'm a Candidate
                    </TabsTrigger>
                    <TabsTrigger value="employer" className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4" />
                        I'm an Employer
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="candidate">
                    <SignupForm role="candidate" />
                </TabsContent>
                <TabsContent value="employer">
                    <SignupForm role="employer" />
                </TabsContent>
            </Tabs>

            <p className="px-8 text-center text-sm text-muted-foreground mt-6">
                Already have an account?{" "}
                <Link href="/auth/login" className="underline underline-offset-4 hover:text-brand-primary">
                    Login
                </Link>
            </p>
        </div>
    );
}

function SignupForm({ role }: { role: "candidate" | "employer" }) {
    return (
        <div className="grid gap-6 animate-in fade-in zoom-in duration-300">
            <form>
                <div className="grid gap-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor={`${role}-first-name`}>First Name</Label>
                            <Input id={`${role}-first-name`} placeholder="John" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor={`${role}-last-name`}>Last Name</Label>
                            <Input id={`${role}-last-name`} placeholder="Doe" required />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor={`${role}-email`}>Email</Label>
                        <Input
                            id={`${role}-email`}
                            placeholder={role === "employer" ? "name@company.com" : "name@example.com"}
                            type="email"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor={`${role}-password`}>Password</Label>
                        <Input
                            id={`${role}-password`}
                            type="password"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <Button className="w-full">
                        {role === 'candidate' ? 'Creat Candidate Account' : 'Create Employer Account'}
                    </Button>
                </div>
            </form>

            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-muted"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                </div>
            </div>

            <Button variant="outline" type="button" className="w-full">
                <Github className="mr-2 h-4 w-4" />
                Github
            </Button>
        </div>
    );
}
