
import { useEffect, useState } from "react";
import VoiceTypingExercise from "./VoiceTypingExercise";
const API_BASE = "https://l2gtbxve6l.execute-api.ap-southeast-2.amazonaws.com/prod";
const PracticeVoiceToText = ({ selectedTopic, setSelectedTopic, setCurrentIndex, currentIndex, sentences}) => {   
     const [audioUrl, setAudioUrl] = useState("");
     
     const [loading, setLoading] = useState(false);
    useEffect(() => {
        if (!sentences[currentIndex]) return;
        const fetchVoiceSentences = async () => {
            setLoading(true);

            setAudioUrl("");
            const form = new FormData();
            form.append("text",sentences[currentIndex] );

            const res = await fetch(`${API_BASE}/getVoice`, {
            method: "POST",
            body: form,
            });
         
          const data = await res.json();
          setAudioUrl(data.audioUrl);
        };
        fetchVoiceSentences();
      }, [sentences[currentIndex]]);
  // Fetch topics on mount
  return (
    <div className="mt-6">
              <button
                onClick={() => setSelectedTopic(null)}
                className="mb-4 text-sm text-blue-600 underline"
              >
                ← Back to topics
              </button>
              <p className="text-xl font-semibold mb-2">Sentence {currentIndex + 1} of {sentences.length}</p>
             <VoiceTypingExercise audioUrl={audioUrl} correctText={sentences[currentIndex]}   setCurrentIndex={setCurrentIndex} currentIndex = {currentIndex} sentences={sentences} selectedTopic={selectedTopic}/>
    </div>
  );
}
export default PracticeVoiceToText;