import { useState, useRef, useEffect } from "react";

export default function MicrophoneButton({ correctText, sentences, currentIndex, setCurrentIndex, selectedTopic}) {
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState("");
  const [accuracy, setAccuracy] = useState(null);
  const recognitionRef = useRef(null);
  const [volume, setVolume] = useState(1);
  const [feedback, setFeedback] = useState("");
  const [completed, setCompleted] = useState(false);

  const toggleRecording = () => {
    setSpokenText("");
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Trình duyệt không hỗ trợ ghi âm.");
      return;
    }

    if (!isListening) {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.continuous = false;

      recognition.onresult = async (event) => {
        const result = event.results[0][0].transcript;
      
        setSpokenText(result);
        await sendToEvaluate(result);
      };

       recognition.onerror = (event) => {
      setFeedback("⚠️ Speech recognition error");
      setIsListening(false);
    };
      recognition.onend = () => setIsListening(false);

      recognition.start();
      recognitionRef.current = recognition;
      setIsListening(true);
    } else {
      recognitionRef.current?.stop();
      setIsListening(false);
    }
  };

  // Fake animation theo volume (cho đẹp)
  useEffect(() => {
    let interval;
    if (isListening) {
      interval = setInterval(() => {
        setVolume(Math.random() * 1.2 + 0.3);
      }, 100);
    } else {
      setVolume(1);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isListening]);

  // Gửi đoạn nói + đoạn chuẩn lên Lambda để chấm điểm
  const sendToEvaluate = async (spoken) => {
    try {
        if (!spoken.trim()) {
        alert("Bạn chưa nói gì. Vui lòng thử lại!");
        return;
        }
        const params = new URLSearchParams();
        params.append("spokenText", spoken);
        params.append("correctText", correctText);
      const res = await fetch("https://itxar6pbq7.execute-api.ap-southeast-2.amazonaws.com/prod/evaluate", {
        method: "POST",
        body: params
      });
      const data = await res.json();
      const acc = data.accuracy ?? 0;
      if (acc >= 80) {
        setFeedback(`✅ Passed! Accuracy: ${acc.toFixed(2)}%`);
        if (currentIndex + 1 < sentences.length) {
          setCurrentIndex(prev => prev + 1);
          
        } else {
          setFeedback("🎉 You've completed this topic!");
          setCompleted(true);

          // ✅ Ghi vào localStorage
          const stored = JSON.parse(localStorage.getItem('completedTopics')) || [];
          if (!stored.includes(selectedTopic)) {
            const updated = [...stored, selectedTopic];
            localStorage.setItem('completedTopics', JSON.stringify(updated));
            window.dispatchEvent(new Event('topicCompleted'));
          }
        }
      } else {
        setFeedback(`❌ Try again. Accuracy: ${acc.toFixed(2)}%`);
      }
      setAccuracy(data.accuracy);
    } catch (err) {
      console.error("Lỗi khi chấm điểm:", err);
    
  };
}

  return (
    <div className="space-y-2 mt-4">
      {<div className="flex justify-center mb-4">
          <button
          onClick={toggleRecording}
          style={{
            transform: `scale(${volume})`,
            transition: "transform 0.1s linear",
          }}
          className={`w-16 h-16 rounded-full text-white text-xl font-bold flex items-center justify-center shadow-md ${
            isListening ? "bg-red-600" : "bg-green-600"
          }`}
        >
          🎤
        </button>
      </div>}
      <div>
        <p><strong>Bạn nói:</strong> {spokenText}</p>
          {feedback && <div className="mt-4 text-md text-gray-700">{feedback}</div>}
      </div>
    </div>
  );
}
