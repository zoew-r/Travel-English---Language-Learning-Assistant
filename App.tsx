import React, { useState, useEffect, useRef } from 'react';
import { APP_DATA } from './constants';
import { Topic, Scenario, Conversation, ViewState, ExplanationResult } from './types';
import Layout from './components/Layout';
import NeuCard from './components/NeuCard';
import NeuButton from './components/NeuButton';
import { explainDialogue, generateSpeech } from './services/geminiService';

// Audio Utility Functions
function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

// Voice Mapping Logic
const getVoiceForSpeaker = (speaker: string): string => {
  if (speaker === 'You') return 'Aoede'; // Consistent voice for "You"
  
  // Hash string to pick a voice consistently for other roles
  const voices = ['Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr'];
  let hash = 0;
  for (let i = 0; i < speaker.length; i++) {
    hash = speaker.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % voices.length;
  return voices[index];
};

function App() {
  const [view, setView] = useState<ViewState>('TOPICS');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [explanation, setExplanation] = useState<ExplanationResult | null>(null);
  const [loadingExplanation, setLoadingExplanation] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  // Audio State
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [loadingAudioIndex, setLoadingAudioIndex] = useState<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);

  useEffect(() => {
    return () => {
      // Cleanup audio on unmount
      if (audioSourceRef.current) {
        audioSourceRef.current.stop();
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const initAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    } else if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
    }
    return audioContextRef.current;
  };

  const stopAudio = () => {
    if (audioSourceRef.current) {
        try {
            audioSourceRef.current.stop();
        } catch (e) {
            // ignore if already stopped
        }
        audioSourceRef.current = null;
    }
    setPlayingIndex(null);
  };

  const handleDialogueClick = async (index: number, text: string, speaker: string) => {
    // 1. Initialize Context (must be user gesture)
    const ctx = initAudioContext();

    // 2. If clicking the currently playing item, toggle (stop)
    if (playingIndex === index) {
        stopAudio();
        return;
    }

    // 3. Stop any currently playing audio
    stopAudio();

    // 4. Start loading new audio
    setLoadingAudioIndex(index);
    const voice = getVoiceForSpeaker(speaker);
    
    const base64Audio = await generateSpeech(text, voice);
    
    if (base64Audio) {
        try {
            const audioBytes = decodeBase64(base64Audio);
            const audioBuffer = await ctx.decodeAudioData(audioBytes.buffer);
            
            const source = ctx.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(ctx.destination);
            
            source.onended = () => {
                setPlayingIndex(null);
                audioSourceRef.current = null;
            };

            source.start(0);
            audioSourceRef.current = source;
            setPlayingIndex(index);
        } catch (err) {
            console.error("Audio decoding failed", err);
        }
    }
    setLoadingAudioIndex(null);
  };

  const handleTopicSelect = (topic: Topic) => {
    setSelectedTopic(topic);
    setView('SCENARIOS');
  };

  const handleScenarioSelect = (scenario: Scenario) => {
    setSelectedScenario(scenario);
    setView('CONVERSATIONS');
  };

  const handleConversationSelect = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    setExplanation(null);
    setShowExplanation(false);
    stopAudio(); // Ensure audio stops when changing conversations
    setView('DIALOGUE');
  };

  const handleBack = () => {
    stopAudio();
    if (view === 'DIALOGUE') {
      setView('CONVERSATIONS');
      setSelectedConversation(null);
    } else if (view === 'CONVERSATIONS') {
      setView('SCENARIOS');
      setSelectedScenario(null);
    } else if (view === 'SCENARIOS') {
      setView('TOPICS');
      setSelectedTopic(null);
    }
  };

  const handleExplain = async () => {
    if (!selectedConversation) return;
    setLoadingExplanation(true);
    setShowExplanation(true);
    const result = await explainDialogue(selectedConversation.dialogue);
    setExplanation(result);
    setLoadingExplanation(false);
  };

  // Helper to format "Key: Value" strings
  const renderFormattedListItem = (text: string, keyColorClass: string, bulletColorClass: string) => {
    const parts = text.split(':');
    const hasKey = parts.length > 1;
    
    return (
        <li className="text-sm text-gray-600 flex items-start leading-relaxed">
            <span className={`${bulletColorClass} mr-2 mt-[2px] text-lg`}>•</span>
            <span>
                {hasKey ? (
                    <>
                        <strong className={`${keyColorClass} font-bold mr-1`}>{parts[0]}:</strong>
                        {parts.slice(1).join(':')}
                    </>
                ) : (
                    text
                )}
            </span>
        </li>
    );
  };

  // --- Views ---

  const renderTopics = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {APP_DATA.topics.map((topic) => (
        <NeuCard key={topic.id} onClick={() => handleTopicSelect(topic)} className="flex flex-col items-center justify-center min-h-[180px] group">
          <div className="text-6xl mb-6 filter drop-shadow-sm group-hover:scale-110 transition-transform duration-300">{topic.icon}</div>
          <h2 className="text-xl font-bold text-gray-700">{topic.name}</h2>
          <p className="text-sm text-gray-400 mt-2">{topic.scenarios.length} Scenarios</p>
        </NeuCard>
      ))}
    </div>
  );

  const renderScenarios = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {selectedTopic?.scenarios.map((scenario) => (
        <NeuCard key={scenario.id} onClick={() => handleScenarioSelect(scenario)} className="flex flex-col min-h-[160px] justify-between">
            <div>
                 <h3 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-200/50 pb-2">{scenario.name}</h3>
                 <ul className="space-y-2">
                    {scenario.conversations.slice(0, 3).map(conv => (
                        <li key={conv.id} className="text-sm text-gray-500 flex items-center">
                            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></span>
                            {conv.title}
                        </li>
                    ))}
                    {scenario.conversations.length > 3 && (
                         <li className="text-xs text-gray-400 italic pl-3.5">+ {scenario.conversations.length - 3} more</li>
                    )}
                 </ul>
            </div>
            <div className="mt-4 text-right">
                <span className="text-xs font-semibold text-blue-500">View Scenario &rarr;</span>
            </div>
        </NeuCard>
      ))}
    </div>
  );

  const renderConversations = () => (
    <div className="space-y-6">
      {selectedScenario?.conversations.map((conversation) => (
        <NeuCard key={conversation.id} onClick={() => handleConversationSelect(conversation)}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                 <h3 className="text-lg font-bold text-gray-800">{conversation.title}</h3>
                 <p className="text-gray-500 text-sm mt-2 leading-relaxed">{conversation.brief}</p>
            </div>
            <div className="flex-shrink-0">
                 <div className="w-10 h-10 rounded-full bg-[#e0e5ec] shadow-[5px_5px_10px_#b8b9be,-5px_-5px_10px_#ffffff] flex items-center justify-center text-blue-500">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                 </div>
            </div>
          </div>
        </NeuCard>
      ))}
    </div>
  );

  const renderDialogue = () => (
    <div className="space-y-8 animate-fade-in">
        <div className="text-center mb-4 text-sm text-gray-400">Tap any message to hear it spoken</div>
        
        {/* Dialogue List */}
        <div className="space-y-6">
            {selectedConversation?.dialogue.map((line, index) => {
                const isYou = line.speaker === "You";
                const isPlaying = playingIndex === index;
                const isLoading = loadingAudioIndex === index;

                return (
                    <div key={index} className={`flex ${isYou ? 'justify-end' : 'justify-start'}`}>
                        <div 
                            onClick={() => handleDialogueClick(index, line.text, line.speaker)}
                            className={`max-w-[85%] md:max-w-[70%] p-5 rounded-2xl text-base leading-relaxed cursor-pointer transition-all duration-200 relative ${
                            isYou 
                            ? `bg-[#e0e5ec] text-gray-800 rounded-tr-none border border-white/40 ${isPlaying || isLoading ? 'shadow-[inset_4px_4px_8px_#b8b9be,inset_-4px_-4px_8px_#ffffff]' : 'shadow-[inset_3px_3px_6px_#b8b9be,inset_-3px_-3px_6px_#ffffff] hover:shadow-[inset_2px_2px_4px_#b8b9be,inset_-2px_-2px_4px_#ffffff]'}` 
                            : `bg-[#e0e5ec] text-gray-700 rounded-tl-none ${isPlaying || isLoading ? 'shadow-[inset_5px_5px_10px_#b8b9be,inset_-5px_-5px_10px_#ffffff]' : 'shadow-[5px_5px_10px_#b8b9be,-5px_-5px_10px_#ffffff] hover:scale-[0.99] active:shadow-[inset_5px_5px_10px_#b8b9be,inset_-5px_-5px_10px_#ffffff]'}`
                        }`}>
                             <div className="flex justify-between items-start mb-1">
                                <div className={`text-xs font-bold uppercase tracking-wider ${isYou ? 'text-blue-500' : 'text-gray-400'}`}>
                                    {line.speaker}
                                </div>
                                
                                {/* Status Icons */}
                                {isLoading && (
                                    <svg className="animate-spin h-4 w-4 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                )}
                                {isPlaying && (
                                    <div className="flex space-x-1 items-end h-4">
                                        <div className="w-1 h-2 bg-blue-500 animate-[bounce_1s_infinite]"></div>
                                        <div className="w-1 h-3 bg-blue-500 animate-[bounce_1s_infinite_0.1s]"></div>
                                        <div className="w-1 h-1.5 bg-blue-500 animate-[bounce_1s_infinite_0.2s]"></div>
                                    </div>
                                )}
                             </div>
                             
                             <div>{line.text}</div>
                        </div>
                    </div>
                );
            })}
        </div>

        {/* AI Action Area */}
        <div className="mt-12 pt-8 border-t border-gray-300/30">
            <div className="flex flex-col items-center">
                <p className="text-sm text-gray-500 mb-4">Want to understand the nuances of this conversation?</p>
                <NeuButton onClick={handleExplain} disabled={loadingExplanation && showExplanation} className="w-full md:w-auto">
                    {loadingExplanation ? (
                        <>
                             <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                             </svg>
                             Analyzing with Gemini...
                        </>
                    ) : (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                            </svg>
                            Explain Key Phrases & Grammar
                        </>
                    )}
                </NeuButton>
            </div>
            
            {showExplanation && explanation && (
                <div className="mt-8 space-y-6">
                    <NeuCard className="!p-0 overflow-hidden">
                        <div className="bg-blue-50/50 p-4 border-b border-white">
                             <h4 className="font-bold text-gray-700 flex items-center">
                                <span className="text-xl mr-2">📚</span> Key Vocabulary
                             </h4>
                        </div>
                        <div className="p-6">
                            <ul className="space-y-3">
                                {explanation.vocabulary.map((item, i) => (
                                    <React.Fragment key={i}>
                                        {renderFormattedListItem(item, 'text-blue-600', 'text-blue-500')}
                                    </React.Fragment>
                                ))}
                            </ul>
                        </div>
                    </NeuCard>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <NeuCard className="!p-0 overflow-hidden">
                             <div className="bg-purple-50/50 p-4 border-b border-white">
                                <h4 className="font-bold text-gray-700 flex items-center">
                                   <span className="text-xl mr-2">💡</span> Grammar Points
                                </h4>
                             </div>
                             <div className="p-6">
                                <ul className="space-y-3">
                                    {explanation.grammar.map((item, i) => (
                                        <React.Fragment key={i}>
                                            {renderFormattedListItem(item, 'text-purple-600', 'text-purple-500')}
                                        </React.Fragment>
                                    ))}
                                </ul>
                             </div>
                        </NeuCard>

                        <NeuCard className="!p-0 overflow-hidden">
                             <div className="bg-teal-50/50 p-4 border-b border-white">
                                <h4 className="font-bold text-gray-700 flex items-center">
                                   <span className="text-xl mr-2">🌍</span> Cultural Tips
                                </h4>
                             </div>
                             <div className="p-6">
                                <ul className="space-y-3">
                                    {explanation.tips.map((item, i) => (
                                        <React.Fragment key={i}>
                                            {renderFormattedListItem(item, 'text-teal-600', 'text-teal-500')}
                                        </React.Fragment>
                                    ))}
                                </ul>
                             </div>
                        </NeuCard>
                    </div>
                </div>
            )}
        </div>
    </div>
  );

  const getTitle = () => {
    switch (view) {
      case 'TOPICS': return APP_DATA.title;
      case 'SCENARIOS': return selectedTopic?.name || 'Scenarios';
      case 'CONVERSATIONS': return selectedScenario?.name || 'Conversations';
      case 'DIALOGUE': return selectedConversation?.title || 'Dialogue';
      default: return APP_DATA.title;
    }
  };

  const getSubtitle = () => {
    switch (view) {
        case 'TOPICS': return "Select a topic to start learning";
        case 'SCENARIOS': return "Choose a situation to practice";
        case 'CONVERSATIONS': return "Pick a conversation";
        case 'DIALOGUE': return selectedScenario?.name; // Show scenario name as subtitle
        default: return "";
    }
  }

  return (
    <Layout 
        title={getTitle()} 
        subtitle={getSubtitle()}
        onBack={view !== 'TOPICS' ? handleBack : undefined}
    >
      {view === 'TOPICS' && renderTopics()}
      {view === 'SCENARIOS' && renderScenarios()}
      {view === 'CONVERSATIONS' && renderConversations()}
      {view === 'DIALOGUE' && renderDialogue()}
    </Layout>
  );
}

export default App;