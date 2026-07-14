import { Bot, FileText, Sparkles } from "lucide-react";

function Header() {
    return (
        <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
            <div className="max-w-5xl mx-auto flex items-center justify-between px-4 sm:px-6 py-4">
                
                {/* Left Side: Brand Logo & Title */}
                <div className="flex items-center gap-3.5">
                    <div className="relative flex items-center justify-center bg-gradient-to-tr from-indigo-600 to-violet-600 text-white p-2.5 rounded-xl shadow-md shadow-indigo-500/10">
                        <Bot size={22} className="relative z-10" />
                    </div>

                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="font-semibold text-gray-900 tracking-tight text-base sm:text-xl">
                                Voice RAG Assistant
                            </h1>
                            <span className="hidden sm:inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs font-medium px-2 py-0.5 rounded-md border border-indigo-100/50">
                                <Sparkles size={10} className="text-indigo-500" /> v1.0
                            </span>
                        </div>
                        <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-0.5">
                            <FileText size={13} className="text-gray-400" />
                            Ask questions contextually from your uploaded PDF
                        </p>
                    </div>
                </div>

                {/* Right Side: Status Indicator */}
                <div className="flex items-center gap-2 bg-emerald-50/60 border border-emerald-100 px-3 py-1.5 rounded-full select-none">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-medium text-emerald-800 tracking-wide hidden xs:inline">
                        System Ready
                    </span>
                </div>

            </div>
        </header>
    );
}

export default Header;