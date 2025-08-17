import React, { useEffect, useState } from "react";
import MicrophoneButton from "./MicrophoneButton";
import { CheckCircle } from "lucide-react";
import PracticeTopic from "./PracticeTopic";
import VoiceTypingExercise from "./VoiceTypingExercise";
import PracticeVoiceToText from "./PracticeVoiceToText";

const API_BASE = "https://x3vn3vh0s3.execute-api.ap-southeast-2.amazonaws.com/prod";

const CheckWriteWordFromVoicePage = () => {
  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [sentences, setSentences] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState("");
   const [completedTopics, setCompletedTopics] = useState(JSON.parse(localStorage.getItem('completedTopics')) || []);

  // Fetch topics on mount
  useEffect(() => {
    const storedCompleted = JSON.parse(localStorage.getItem('completedTopics')) || [];
    setCompletedTopics(storedCompleted);
    const fetchTopics = async () => {
      const res = await fetch(`${API_BASE}/topics`);
      const data = await res.json();
      setTopics(data);
    };
    fetchTopics();
    const loadCompleted = () => {
      const stored = JSON.parse(localStorage.getItem('completedTopics')) || [];
      setCompletedTopics(stored);
    };
    loadCompleted();

    // Listen for completion events
    const onCompleteEvent = () => loadCompleted();
    window.addEventListener('topicCompleted', onCompleteEvent);

    return () => window.removeEventListener('topicCompleted', onCompleteEvent);

    // Setup speech recognition

  }, []);

  // Fetch sentences when topic is selected
  useEffect(() => {
    if (!selectedTopic) return;
    const fetchSentences = async () => {
      const res = await fetch(`${API_BASE}/sentences?topic=${encodeURIComponent(selectedTopic)}`);
      const data = await res.json();
      setSentences(data);
      setCurrentIndex(0);
      setFeedback("");
    };
    fetchSentences();
  }, [selectedTopic]);

const isCompleted = (topic) => completedTopics.includes(topic);
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">🎤 Practice listening and writing English</h1>

      {!selectedTopic ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {topics?.map((topic, i) => (
            
            <div
                key={topic}
                className="relative cursor-pointer hover:shadow-xl transition rounded-xl border p-6 text-center text-lg font-semibold"
                onClick={() => setSelectedTopic(topic)}
                >
                {topic}
                {isCompleted(topic) && (
                    <CheckCircle className="absolute top-2 right-2 text-green-500" />
                )}
            </div>
          ))}
        </div>
      ) : (
       <>
          <PracticeVoiceToText
            selectedTopic={selectedTopic}
            setSelectedTopic={setSelectedTopic}
            setCurrentIndex={setCurrentIndex}
            currentIndex={currentIndex}
            sentences={sentences}
            />
           
       </>
      )}
    </div>
  );
};

export default CheckWriteWordFromVoicePage;
