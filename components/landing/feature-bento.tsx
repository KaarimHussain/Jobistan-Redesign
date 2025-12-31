import { FileText, MessageCircle, Bell } from "lucide-react";

export function FeatureBento() {
    return (
        <section className="py-20 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Built for Speed. <span className="text-brand-primary">Powered by AI.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-2 gap-6 max-w-5xl mx-auto h-auto md:h-[500px]">

                    {/* Large Card (Left) */}
                    <div className="md:col-span-2 md:row-span-2 bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between overflow-hidden relative">
                        <div className="relative z-10">
                            <div className="w-12 h-12 bg-purple-50 dark:bg-purple-900/20 rounded-xl flex items-center justify-center mb-6">
                                <FileText className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-foreground mb-2">AI Resume Parser</h3>
                            <p className="text-muted-foreground max-w-sm">Stop manually filling forms. We parse your CV in seconds and auto-fill your specialized profile.</p>
                        </div>

                        {/* Visual Abstraction */}
                        <div className="mt-8 relative bg-muted/50 rounded-t-xl border-t border-x border-border p-6 h-64 -mb-8 -mx-4 transform translate-y-4">
                            <div className="flex gap-4">
                                <div className="w-1/3 bg-background h-32 shadow-sm rounded-lg p-3 space-y-2 opacity-50">
                                    <div className="h-2 w-12 bg-muted rounded"></div>
                                    <div className="h-2 w-full bg-muted/50 rounded"></div>
                                    <div className="h-2 w-full bg-muted/50 rounded"></div>
                                    <div className="h-2 w-3/4 bg-muted/50 rounded"></div>
                                </div>
                                <div className="flex items-center justify-center">
                                    <div className="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold">
                                        →
                                    </div>
                                </div>
                                <div className="w-1/2 bg-background h-40 shadow-lg rounded-lg border border-brand-primary/20 p-4 space-y-3 z-10">
                                    <div className="flex justify-between">
                                        <div className="h-3 w-20 bg-brand-primary/20 rounded"></div>
                                        <div className="h-3 w-8 bg-green-100 text-green-600 rounded text-[8px] flex items-center justify-center font-bold">98%</div>
                                    </div>
                                    <div className="h-2 w-full bg-muted rounded"></div>
                                    <div className="h-2 w-full bg-muted rounded"></div>
                                    <div className="flex gap-2">
                                        <div className="h-6 w-12 bg-blue-50 dark:bg-blue-900/20 rounded"></div>
                                        <div className="h-6 w-12 bg-blue-50 dark:bg-blue-900/20 rounded"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Medium Card (Top Right) */}
                    <div className="bg-card rounded-3xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow flex flex-col relative overflow-hidden group">
                        <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-xl flex items-center justify-center mb-4">
                            <MessageCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-2">WhatsApp Integration</h3>
                        <p className="text-sm text-muted-foreground">Chat with recruiters where you are most active.</p>
                        <div className="absolute top-4 right-4 bg-green-500 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                            Live
                        </div>
                    </div>

                    {/* Medium Card (Bottom Right) */}
                    <div className="bg-card rounded-3xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow flex flex-col relative overflow-hidden">
                        <div className="w-12 h-12 bg-orange-50 dark:bg-orange-900/20 rounded-xl flex items-center justify-center mb-4">
                            <Bell className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-2">Instant Job Alerts</h3>
                        <p className="text-sm text-muted-foreground">Be the first to apply when a matching role drops.</p>

                        {/* Visual */}
                        <div className="absolute right-4 bottom-4 w-32 bg-background shadow-lg border border-border rounded-lg p-2 transform rotate-3 origin-bottom-right">
                            <div className="text-[10px] font-bold text-foreground">New React Job Match</div>
                            <div className="text-[10px] text-green-600 font-bold">$40k/yr • Remote</div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
