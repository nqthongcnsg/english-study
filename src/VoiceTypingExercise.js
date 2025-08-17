import { useState } from 'react';

const VoiceTypingExercise = ({ audioUrl,sentences, correctText, currentIndex, setCurrentIndex, selectedTopic}) => {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [feedback, setFeedback] = useState("");
  const [completed, setCompleted] = useState(false);

  const handleCheck = async () => {
    setLoading(true);
    setSubmitted(true);

    try {
        const params = new URLSearchParams();
        params.append("spokenText", inputText);
        params.append("correctText", correctText);
      const res = await fetch("https://itxar6pbq7.execute-api.ap-southeast-2.amazonaws.com/prod/evaluate", {
        method: "POST",
        body: params
      });
      const data = await res.json();
      const acc = data.accuracy ?? 0;
      if (acc >= 90) {
        setFeedback(`✅ Passed! Accuracy: ${acc.toFixed(2)}%`);
        if (currentIndex + 1 < sentences.length) {
          setInputText('');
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
      
    } catch (err) {
      console.error('Error evaluating text', err);
  }

    setLoading(false);
  };
console.log("Audio URL:", audioUrl);
  return (
    <div className="max-w-xl mx-auto mt-6 p-4 border rounded-xl shadow">
      
     {audioUrl ? (<audio src={audioUrl} controls autoPlay onError={() => alert(`Không thể phát audio. Hãy thử lại hoặc kiểm tra link. ${audioUrl}`)} className="w-full mb-4" />) : (
      <div className="text-center text-gray-500">Loading audio...</div>)} 
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Type what you hear..."
        className="w-full border p-2 rounded mb-4"
      />

      <button
        onClick={handleCheck}
        disabled={loading || !inputText.trim()}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {loading ? 'Checking...' : 'Check'}
      </button>

      {submitted && (
        <div className="mt-4">
          {feedback && <div className="mt-4 text-md text-gray-700">{feedback}</div>}
        </div>
      )}
    </div>
  );
};

export default VoiceTypingExercise;
