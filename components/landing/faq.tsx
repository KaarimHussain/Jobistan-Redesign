"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/components/ui/button"; // Reusing cn from button or utils

// Simple Accordion Item Component
function AccordionItem({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) {
    return (
        <div className="border border-border rounded-xl overflow-hidden bg-card transition-all duration-200">
            <button
                onClick={onClick}
                className="flex items-center justify-between w-full p-6 text-left font-bold text-foreground hover:bg-muted/50 transition-colors"
            >
                <span className="text-lg">{question}</span>
                {isOpen ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
            </button>
            <div
                className={cn(
                    "px-6 text-muted-foreground overflow-hidden transition-all duration-300 ease-in-out",
                    isOpen ? "max-h-48 pb-6 opacity-100" : "max-h-0 opacity-0"
                )}
            >
                {answer}
            </div>
        </div>
    );
}

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        {
            q: "Is Jobistan really free for candidates?",
            a: "Yes, 100% free forever for job seekers. We monetize by charging companies specifically for premium features like the Talent Collective and featured job posts."
        },
        {
            q: "Are these jobs remote?",
            a: "Yes, we focus exclusively on remote-first and hybrid global roles. Our goal is to connect talent from anywhere with opportunities everywhere."
        },
        {
            q: "How do I get paid by international companies?",
            a: "Most global employers use platforms like Deel, Wise, or direct bank transfer to handle payroll compliantly. We help guide you through the process once you're hired."
        }
    ];

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Questions? We have answers.</h2>
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem
                            key={index}
                            question={faq.q}
                            answer={faq.a}
                            isOpen={openIndex === index}
                            onClick={() => handleToggle(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
