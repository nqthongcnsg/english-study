import MicrophoneButton from "./MicrophoneButton";

const PracticeTopic = ({ selectedTopic, setSelectedTopic, setCurrentIndex, currentIndex, sentences}) => {
  // Fetch topics on mount
  return (
    <div className="mt-6">
              <button
                onClick={() => setSelectedTopic(null)}
                className="mb-4 text-sm text-blue-600 underline"
              >
                ← Back to topics
              </button>
    
              <div className="bg-yellow-50 p-4 rounded shadow">
                <p className="text-xl font-semibold mb-2">Sentence {currentIndex + 1} of {sentences.length}</p>
                <h2 className="text-xl font-bold">🎤 Đánh giá phát âm</h2>
                      <p><strong>Câu mẫu: {sentences[currentIndex]}</strong> </p> 
                      <MicrophoneButton correctText={sentences[currentIndex]}   setCurrentIndex={setCurrentIndex} currentIndex = {currentIndex} sentences={sentences} selectedTopic={selectedTopic}/>
              </div>
    </div>
  );
}
export default PracticeTopic;