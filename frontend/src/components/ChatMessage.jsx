import { Bot, User } from "lucide-react";

function ChatMessage({ message }) {
    const isUser = message.sender === "user";

    return (
        <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
            <div className={`flex gap-3.5 max-w-[85%] sm:max-w-2xl ${isUser ? "flex-row-reverse" : "flex-row"}`}>
                
                {/* Profile Avatar */}
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm border transition-all duration-200 ${
                    isUser
                        ? "bg-white border-indigo-100 text-indigo-600"
                        : "bg-gradient-to-tr from-indigo-600 to-violet-600 border-transparent text-white"
                }`}>
                    {isUser ? <User size={15} strokeWidth={2.5} /> : <Bot size={15} strokeWidth={2.5} />}
                </div>

                {/* Message Bubble Container */}
                <div className={`rounded-2xl px-4 py-3 text-sm sm:text-base leading-relaxed transition-all shadow-sm ${
                    isUser
                        ? "bg-gradient-to-tr from-indigo-600 to-violet-600 text-white rounded-tr-none shadow-indigo-500/5"
                        : "bg-white text-gray-800 border border-gray-100 rounded-tl-none"
                }`}>
                    <p className="whitespace-pre-wrap">{message.text}</p>
                </div>

            </div>
        </div>
    );
}

export default ChatMessage;