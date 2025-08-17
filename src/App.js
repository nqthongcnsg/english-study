import { useEffect, useState } from "react";
import PronunciationEvaluator from "./PronunciationEvaluator";
import TranslateAndSpeakComponent from "./TranslateAndSpeakComponent";
import TopicSelector from "./ListTopic";
import TopicsPage from "./ListTopic";
import CheckWriteWordFromVoicePage from "./checkWriteWordFromVoicePage";

function App() {
  const [mode, setMode] = useState("translate"); // hoặc "pronounce"
  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);

  useEffect(() => {
  fetch("https://x3vn3vh0s3.execute-api.ap-southeast-2.amazonaws.com/prod/topics")
    .then((res) => res.json())
    .then((data) => {
      setTopics(data);
    })
    .catch((err) => console.error("Failed to load topics", err));
    
}, []);;


  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-white flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-lg p-6 space-y-6 border">
        <h1 className="text-2xl font-bold text-indigo-700 text-center">🌐 Translate & Speak</h1>

        <div className="flex justify-around mb-4">
          <button
            onClick={() => setMode("translate")}
            className={`px-4 py-2 rounded ${mode === "translate" ? "bg-indigo-600 text-white" : "bg-gray-200"}`}
          >
            Dịch
          </button>
  
        </div>
        <TranslateAndSpeakComponent/>
      </div>
       <TopicsPage/>
       <CheckWriteWordFromVoicePage/>
    </div>
  );
}

export default App;
