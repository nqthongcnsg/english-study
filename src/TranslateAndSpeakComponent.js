import { useState } from "react";
import PronunciationEvaluator from "./PronunciationEvaluator";

function TranslateAndSpeakComponent() {
  const [text, setText] = useState("");
  const [translated, setTranslated] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
    setLoading(true);
    setTranslated("");
    setAudioUrl("");

    const form = new FormData();
    form.append("text", text);

    const res = await fetch("https://6kmy5abu2j.execute-api.ap-southeast-2.amazonaws.com/dev/translate-and-speak", {
      method: "POST",
      body: form
    });

    const data = await res.json();
    setTranslated(data.translatedText);
    setAudioUrl(data.audioUrl);
    setLoading(false);
  };

  return (
    <>
    <div className="max-w-xl w-full bg-white rounded-2xl shadow-lg p-6 space-y-6 border">
        <h1 className="text-2xl font-bold text-indigo-700 text-center">🌐 Translate & Speak</h1>

        <textarea
          rows={4}
          className="w-full p-3 border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Nhập văn bản tiếng Việt..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          onClick={handleTranslate}
          disabled={loading || !text.trim()}
          className="w-full py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition disabled:bg-gray-300"
        >
          {loading ? "Đang xử lý..." : "🚀 Dịch & Đọc"}
        </button>

        {translated && (
          <div className="text-center">
            <p className="text-gray-600">📝 Bản dịch:</p>
            <p className="font-medium text-lg text-indigo-700 mb-2">{translated}</p>
            <audio controls src={audioUrl} className="mx-auto" />
          </div>
        )}
      </div>
    
    </>
  );
}

export default TranslateAndSpeakComponent;
