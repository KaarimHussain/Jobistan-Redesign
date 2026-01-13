"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { MapPin, Search } from "lucide-react";

export function JobFilters() {
    const [salaryType, setSalaryType] = useState("custom");

    return (
        <div className="w-full space-y-8 bg-white dark:bg-card p-6 rounded-xl border border-border/50 shadow-sm h-[calc(100vh-15vh)] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h3 className="font-bold text-xl text-foreground">Filter</h3>
                <Button variant="ghost" className="text-orange-500 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950/20 px-0 font-bold">
                    Reset
                </Button>
            </div>

            {/* Job Location */}
            <div className="space-y-3">
                <h4 className="font-bold text-base text-foreground">Job Location</h4>
                <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                    <Input
                        placeholder="Jakarta, Indonesia"
                        className="pl-10 h-12 bg-muted/20 border-border/60"
                    />
                </div>
            </div>

            {/* Job Position */}
            <div className="space-y-3">
                <h4 className="font-bold text-base text-foreground">Job Position</h4>
                <div className="grid grid-cols-2 gap-4">
                    {["On Site", "Remote", "Hybrid"].map((item) => (
                        <div key={item} className="flex items-center space-x-2">
                            <Checkbox id={`pos-${item}`} className="data-[state=checked]:bg-brand-primary data-[state=checked]:text-white data-[state=checked]:border-brand-primary border-muted-foreground/30 w-5 h-5 rounded" />
                            <Label htmlFor={`pos-${item}`} className="font-medium text-muted-foreground cursor-pointer">{item}</Label>
                        </div>
                    ))}
                </div>
            </div>

            {/* Job Type */}
            <div className="space-y-3">
                <h4 className="font-bold text-base text-foreground">Job Type</h4>
                <div className="grid grid-cols-2 gap-4">
                    {["Fulltime", "Partime", "Freelance", "Contract"].map((item) => (
                        <div key={item} className="flex items-center space-x-2">
                            <Checkbox id={`type-${item}`} defaultChecked={item === "Fulltime" || item === "Partime"} className="data-[state=checked]:bg-brand-primary data-[state=checked]:text-white data-[state=checked]:border-brand-primary border-muted-foreground/30 w-5 h-5 rounded" />
                            <Label htmlFor={`type-${item}`} className="font-medium text-muted-foreground cursor-pointer">{item}</Label>
                        </div>
                    ))}
                </div>
            </div>

            {/* Salary Range */}
            <div className="space-y-3">
                <h4 className="font-bold text-base text-foreground">Salary Range</h4>
                <div className="grid grid-cols-2 gap-4 mb-3">
                    {["$1k - $2k", "$3k - $4k", "$5k - $6k", "Custom"].map((item) => (
                        <div key={item} className="flex items-center space-x-2" onClick={() => setSalaryType(item.toLowerCase())}>
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center cursor-pointer ${salaryType === item.toLowerCase() || (item === "Custom" && salaryType === "custom") ? "border-brand-primary" : "border-muted-foreground/30"}`}>
                                {(salaryType === item.toLowerCase() || (item === "Custom" && salaryType === "custom")) && (
                                    <div className="w-2.5 h-2.5 rounded-full bg-brand-primary" />
                                )}
                            </div>
                            <Label className="font-medium text-muted-foreground cursor-pointer">{item}</Label>
                        </div>
                    ))}
                </div>
                {salaryType === "custom" && (
                    <div className="flex items-center gap-3">
                        <div className="relative flex-1">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">$</span>
                            <Input className="pl-6 text-center font-semibold bg-muted/20" defaultValue="7000" />
                        </div>
                        <div className="w-2 h-[2px] bg-border" />
                        <div className="relative flex-1">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">$</span>
                            <Input className="pl-6 text-center font-semibold bg-muted/20" defaultValue="10000" />
                        </div>
                    </div>
                )}
            </div>

            {/* Job Function */}
            <div className="space-y-3">
                <h4 className="font-bold text-base text-foreground">Job Function</h4>
                <div className="space-y-3">
                    {["Product Designer", "UI/UX Designer", "Web Designer", "Front End Developer", "Fullstack Developer"].map((item) => (
                        <div key={item} className="flex items-center space-x-3">
                            <Checkbox id={`func-${item}`} className="data-[state=checked]:bg-brand-primary data-[state=checked]:text-white data-[state=checked]:border-brand-primary border-muted-foreground/30 w-5 h-5 rounded" />
                            <Label htmlFor={`func-${item}`} className="font-medium text-muted-foreground cursor-pointer">{item}</Label>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
