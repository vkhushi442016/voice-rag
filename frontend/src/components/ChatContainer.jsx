import { useEffect, useRef, useState } from "react";
import api from "../service/api";

import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import VoiceButton from "./VoiceButton";

function ChatContainer() {
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([
        {
            sender: "bot",
            text: "👋 Hello! Ask me anything about your PDF document.",
        },
    ]);

    const [loading, setLoading] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [uploadStatus, setUploadStatus] = useState("");

    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages, loading]);

    async function askQuestion(customQuestion) {
        const finalQuestion = typeof customQuestion === "string" ? customQuestion : question;

        if (!finalQuestion.trim() || loading) return;

        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
        }

        setIsProcessing(true);
        setLoading(true);

        setMessages((prev) => [
            ...prev,
            { sender: "user", text: finalQuestion.trim() },
        ]);

        setQuestion("");

        try {
            const res = await api.post("/chat", { question: finalQuestion.trim() });
            const answer = res.data.answer;

            setMessages((prev) => [
                ...prev,
                { sender: "bot", text: answer },
            ]);

            if ('speechSynthesis' in window) {
                setIsSpeaking(true);
                const speech = new SpeechSynthesisUtterance(answer);
                speech.lang = "en-US";
                speech.onend = () => setIsSpeaking(false);
                speech.onerror = () => setIsSpeaking(false);
                window.speechSynthesis.speak(speech);
            }

        } catch (err) {
            console.error(err);
            setMessages((prev) => [
                ...prev,
                { sender: "bot", text: "Sorry, I ran into an error trying to process that. Please try again." },
            ]);
        } finally {
            setLoading(false);
            setIsProcessing(false);
        }
    }

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const formData = new FormData();
        formData.append("pdf", file);

        try {
            setUploadStatus("Uploading PDF...");

            const res = await api.post("/upload", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            setUploadStatus(res.data.message || "PDF uploaded successfully!");

        } catch (err) {
            console.error(err);
            setUploadStatus("Upload failed.");
        }

        // Hide the message after 3 seconds
        setTimeout(() => {
            setUploadStatus("");
        }, 3000);
    };

    return (
        <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-73px)] bg-slate-50/30 sm:border-x border-gray-100 relative">

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto px-4 py-6 sm:p-6 space-y-6 scrollbar-thin scrollbar-thumb-gray-200">
                {messages.map((message, index) => (
                    <ChatMessage key={index} message={message} />
                ))}

                {/* Modern Skeleton Typing Loader */}
                {loading && (
                    <div className="flex items-start gap-3.5 max-w-[80%] animate-pulse">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-violet-500 opacity-20 shrink-0" />
                        <div className="space-y-2 pt-1.5 w-full">
                            <div className="h-3 bg-gray-200 rounded-md w-2/3" />
                            <div className="h-3 bg-gray-200 rounded-md w-1/2" />
                        </div>
                    </div>
                )}

                <div ref={bottomRef} />
            </div>

            {/* Floating Action/Input Area */}
            <div className="p-4 bg-gradient-to-t from-white via-white/90 to-transparent">
                <ChatInput
                    question={question}
                    setQuestion={setQuestion}
                    askQuestion={askQuestion}
                    isProcessing={isProcessing}
                    handleFileUpload={handleFileUpload}
                    uploadStatus={uploadStatus}
                    isListening={isListening}
                    setIsListening={setIsListening}
                />
                <p className="text-center text-[11px] text-gray-400 mt-2 tracking-wide select-none">
                    AI generated responses can mistake details. Verify important context.
                </p>
            </div>

            {/* <VoiceButton
                askQuestion={askQuestion}
                isListening={isListening}
                setIsListening={setIsListening}
                isProcessing={isProcessing}
            /> */}
        </div>
    );
}

export default ChatContainer;