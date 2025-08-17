import { useState } from "react";
import MicrophoneButton from "./MicrophoneButton";

function PronunciationEvaluator({ correctText }) {
  const [spokenText, setSpokenText] = useState("");
  const [accuracy, setAccuracy] = useState(null);

  const startSpeech = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Trình duyệt của bạn không hỗ trợ nhận giọng nói.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setSpokenText(text);
    };
    recognition.start();
  };


  return (
    <div className="mt-6 p-4 border rounded shadow">
      <h2 className="text-xl font-bold">🎤 Đánh giá phát âm</h2>
      <p><strong>Câu mẫu: Hello everyone!</strong> {correctText}</p>      

      <MicrophoneButton correctText={"Hello everyone!"}/>
    </div>
  );
}

export default PronunciationEvaluator;
