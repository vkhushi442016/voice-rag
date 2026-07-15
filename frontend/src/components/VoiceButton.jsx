import { Mic } from "lucide-react";
import { useRef, useEffect } from "react";

function VoiceButton({
    askQuestion,
    isListening,
    setIsListening,
    isProcessing
}) {
    const recognitionRef = useRef(null);

    // Clean up speech recognition if the component unmounts mid-speech
    useEffect(() => {
        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, []);

    const toggleListening = () => {
        if (isProcessing) return;

        // If already listening, stop it
        if (isListening && recognitionRef.current) {
            recognitionRef.current.stop();
            setIsListening(false);
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Speech Recognition is not supported in this browser. Try Chrome or Safari.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;

        recognition.lang = "en-US";
        recognition.interimResults = false;
        recognition.continuous = false;
        recognition.maxAlternatives = 1;

        setIsListening(true);
        
        try {
            recognition.start();
        } catch (error) {
            console.error("Failed to start recognition:", error);
            setIsListening(false);
        }

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setIsListening(false);
            if (transcript.trim()) {
                askQuestion(transcript);
            }
        };

        recognition.onerror = (event) => {
            // "no-speech" is a common error if the user stays silent, we handle it gracefully
            if (event.error !== "no-speech") {
                console.error("Speech recognition error:", event.error);
            }
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };
    };

    return (
        <div className="relative flex items-center justify-center">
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
                    relative w-14 h-14 rounded-full flex items-center justify-center 
                    transition-all duration-300 ease-out select-none outline-none z-10
                    ${isListening 
                        ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white scale-105 shadow-[0_0_20px_rgba(244,63,94,0.4)] ring-4 ring-rose-500/20 border-transparent" 
                        : "bg-white text-gray-700 border border-gray-200 shadow-sm hover:border-gray-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-98"
                    }
                    ${isProcessing ? "opacity-40 cursor-not-allowed pointer-events-none" : ""}
                `}
                aria-label={isListening ? "Stop listening" : "Start voice input"}
            >
                {/* Internal fast ripple effect */}
                {isListening && (
                    <span className="absolute inset-0 rounded-full bg-rose-500/30 animate-ping [animation-duration:1.5s] pointer-events-none" />
                )}
                
                <Mic 
                    size={20} 
                    className={`relative z-10 transition-all duration-300 ${
                        isListening ? "scale-110" : "text-gray-500 hover:text-gray-800"
                    }`} 
                />
            </button>
        </div>
    );
}

export default VoiceButton;