import { Send, Paperclip } from "lucide-react";
import VoiceButton from "./VoiceButton";
import { useState } from "react";

function ChatInput({
    question,
    setQuestion,
    askQuestion,
    isProcessing,
    handleFileUpload,
    uploadStatus,
    isListening,
    setIsListening,
}) {
    const hasText = question.trim();

    return (
        <div className="max-w-3xl mx-auto w-full px-4">
            {/* Elegant, clean upload status badge */}
            {uploadStatus && (
                <div className="flex items-center gap-1.5 mb-2 ml-2 animate-fade-in">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <p className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                        {uploadStatus}
                    </p>
                </div>
            )}

            <div className="flex items-center gap-2 p-1.5 bg-white border border-gray-200/80 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] focus-within:ring-4 focus-within:ring-indigo-500/10 focus-within:border-indigo-500/80 transition-all duration-200 w-full">

                {/* Upload Button */}
                <label
                    htmlFor="pdf-upload"
                    className={`
                        cursor-pointer h-11 w-11 rounded-xl flex items-center justify-center transition-all duration-200 shrink-0 select-none
                        text-gray-500 hover:text-gray-800 hover:bg-gray-50 active:scale-95
                        ${isProcessing ? "opacity-40 pointer-events-none" : ""}
                    `}
                    aria-label="Upload document"
                >
                    <Paperclip size={19} />
                </label>

                <input
                    id="pdf-upload"
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={handleFileUpload}
                    disabled={isProcessing}
                />

                {/* Main Text Input */}
                <input
                    className="flex-1 bg-transparent px-2 py-2 text-gray-800 placeholder-gray-400 focus:outline-none disabled:cursor-not-allowed text-sm sm:text-base disabled:opacity-50"
                    placeholder="Ask your document anything..."
                    value={question}
                    disabled={isProcessing}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !isProcessing && hasText) {
                            askQuestion();
                        }
                    }}
                />

                {/* Voice Button Wrapper (Adjusted slightly to match the 44px container) */}
                <div className="scale-[0.82] origin-center shrink-0">
                    <VoiceButton
                        askQuestion={askQuestion}
                        isListening={isListening}
                        setIsListening={setIsListening}
                        isProcessing={isProcessing}
                    />
                </div>

                {/* Send Button */}
                <button
                    onClick={() => hasText && askQuestion()}
                    disabled={isProcessing || !hasText}
                    className="h-11 w-11 bg-indigo-600 hover:bg-indigo-700 active:scale-95 disabled:bg-gray-50 disabled:text-gray-300 disabled:scale-100 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition-all duration-200 shrink-0 shadow-sm shadow-indigo-600/10"
                    aria-label="Send message"
                >
                    <Send 
                        size={16} 
                        className={`transition-transform duration-200 ${
                            hasText && !isProcessing ? 'translate-x-[0.5px] -translate-y-[0.5px]' : ''
                        }`} 
                    />
                </button>
            </div>
        </div>
    );
}

export default ChatInput;