import { Mic } from "lucide-react";
import { useRef } from "react";

function VoiceButton({
    askQuestion,
    isListening,
    setIsListening,
    isProcessing
}) {
    const recognitionRef = useRef(null);

    const toggleListening = () => {
        if (isProcessing) return;

        if (isListening && recognitionRef.current) {
            recognitionRef.current.stop();
            setIsListening(false);
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Speech Recognition is not supported in this browser.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;

        recognition.lang = "en-US";
        recognition.interimResults = false;
        recognition.continuous = false;
        recognition.maxAlternatives = 1;

        setIsListening(true);
        recognition.start();

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setIsListening(false);
            if (transcript.trim()) {
                askQuestion(transcript);
            }
        };

        recognition.onerror = (event) => {
            console.error(event.error);
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };
    };

    return (
        <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 flex items-center justify-center z-50">
            {/* Ambient Concentric Audio Pulse Waves */}
            {isListening && (
                <>
                    <div className="absolute w-24 h-24 bg-rose-500/20 rounded-full animate-ping pointer-events-none" />
                    <div className="absolute w-20 h-20 bg-rose-500/30 rounded-full animate-pulse pointer-events-none [animation-duration:1.2s]" />
                </>
            )}

            <button
                onClick={toggleListening}
                disabled={isProcessing}
                className={`
                    relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ease-out select-none
                    ${isListening 
                        ? "bg-gradient-to-tr from-rose-500 to-red-600 text-white scale-110 shadow-red-500/30 ring-4 ring-rose-500/20" 
                        : "bg-gradient-to-tr from-indigo-600 to-violet-600 text-white hover:from-indigo-700 hover:to-violet-700 hover:-translate-y-0.5 hover:shadow-indigo-500/20 hover:shadow-xl active:scale-95"
                    }
                    ${isProcessing ? "opacity-40 cursor-not-allowed pointer-events-none" : ""}
                `}
                aria-label={isListening ? "Stop listening" : "Start voice input"}
            >
                <Mic 
                    size={22} 
                    className={`transition-transform duration-300 ${isListening ? "animate-bounce [animation-duration:1s]" : ""}`} 
                />
            </button>
        </div>
    );
}

export default VoiceButton;