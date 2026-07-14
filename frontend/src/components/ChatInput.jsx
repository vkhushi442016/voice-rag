import { Send, Paperclip } from "lucide-react";

function ChatInput({
    question,
    setQuestion,
    askQuestion,
    isProcessing,
    handleFileUpload,
    uploadStatus
}) {
    const hasText = question.trim();

    return (
        <>
            {uploadStatus && (
                <p className="mt-2 text-sm text-green-600">
                    {uploadStatus}
                </p>
            )}
            <div className="flex items-center gap-2 p-1.5 bg-white border border-gray-200/80 rounded-2xl shadow-sm focus-within:ring-4 focus-within:ring-indigo-500/10 focus-within:border-indigo-500 transition-all duration-200 max-w-3xl mx-auto w-full">

                {/* Upload Button */}
                <label
                    htmlFor="pdf-upload"
                    className="cursor-pointer bg-white border rounded-xl p-3 hover:bg-gray-100 transition"
                >
                    <Paperclip size={20} />
                </label>

                <input
                    id="pdf-upload"
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={handleFileUpload}
                />

                <input
                    className="flex-1 bg-transparent px-3 py-2.5 text-gray-800 placeholder-gray-400 focus:outline-none disabled:cursor-not-allowed text-sm sm:text-base"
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

                <button
                    onClick={() => hasText && askQuestion()}
                    disabled={isProcessing || !hasText}
                    className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 disabled:bg-gray-50 disabled:text-gray-300 disabled:scale-100 disabled:cursor-not-allowed text-white p-3 rounded-xl flex items-center justify-center transition-all duration-200 shrink-0"
                    aria-label="Send message"
                >
                    <Send size={16} className={`transition-transform duration-200 ${hasText && !isProcessing ? 'translate-x-[0.5px] -translate-y-[0.5px]' : ''}`} />
                </button>
            </div>


        </>

    );
}

export default ChatInput;