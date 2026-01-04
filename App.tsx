import React, { useState, useRef, useEffect, useMemo } from 'react';
import { COURSE_DATA } from './data';
import { AppView, Lesson, Exercise, AIAnalysisResult } from './types';
import { analyzeAudio, playPronunciation } from './services/geminiService';
import { MicrophoneButton } from './components/MicrophoneButton';
import { 
  BookOpen, Star, ArrowLeft, CheckCircle2, AlertCircle, 
  Trophy, ChevronRight, Lock, Volume2, Activity, Search, X, Filter 
} from 'lucide-react';

export default function App() {
  const [view, setView] = useState<AppView>(AppView.HOME);
  const [lessons, setLessons] = useState<Lesson[]>(COURSE_DATA);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [feedback, setFeedback] = useState<AIAnalysisResult | null>(null);
  const [totalStars, setTotalStars] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioAnalyser, setAudioAnalyser] = useState<AnalyserNode | null>(null);
  
  // Practice Mode States
  const [practiceSearch, setPracticeSearch] = useState('');
  const [activePracticeItem, setActivePracticeItem] = useState<Exercise | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);

  const activeLesson = lessons.find(l => l.id === activeLessonId) || null;

  // Extract all unique exercises for practice
  const practiceItems = useMemo(() => {
    const items: Exercise[] = [];
    const seen = new Set();
    COURSE_DATA.forEach(lesson => {
      lesson.exercises.forEach(ex => {
        if (!seen.has(ex.arabic)) {
          items.push(ex);
          seen.add(ex.arabic);
        }
      });
    });
    return items;
  }, []);

  const makhrajGroups = useMemo(() => {
    const groups = new Set<string>();
    practiceItems.forEach(item => {
      if (item.makhrajGroup) groups.add(item.makhrajGroup);
    });
    return Array.from(groups);
  }, [practiceItems]);

  const filteredPracticeItems = useMemo(() => {
    return practiceItems.filter(item => {
      const matchesSearch = 
        item.arabic.includes(practiceSearch) || 
        item.transliteration.toLowerCase().includes(practiceSearch.toLowerCase()) ||
        (item.banglaMeaning && item.banglaMeaning.includes(practiceSearch));
      const matchesFilter = !selectedFilter || item.makhrajGroup === selectedFilter;
      return matchesSearch && matchesFilter;
    });
  }, [practiceItems, practiceSearch, selectedFilter]);

  useEffect(() => {
    const saved = localStorage.getItem('quran_porun_progress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const mergedLessons = COURSE_DATA.map(l => {
          const savedLesson = parsed.find((pl: Lesson) => pl.id === l.id);
          return {
            ...l,
            isLocked: false, 
            stars: savedLesson?.stars || 0
          };
        });
        setLessons(mergedLessons);
      } catch (e) {
        console.error("Failed to load progress", e);
      }
    } else {
      setLessons(COURSE_DATA.map(l => ({ ...l, isLocked: false })));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('quran_porun_progress', JSON.stringify(lessons));
    const stars = lessons.reduce((acc, l) => acc + (l.stars || 0), 0);
    setTotalStars(stars);
  }, [lessons]);

  const startLesson = (lesson: Lesson) => {
    if (lesson.isLocked) return;
    setActiveLessonId(lesson.id);
    setCurrentExerciseIndex(0);
    setFeedback(null);
    setView(AppView.LESSON);
  };

  const startRecording = async () => {
    setFeedback(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      setAudioAnalyser(analyser);
      audioContextRef.current = audioCtx;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        await processAudio(audioBlob);
        stream.getTracks().forEach(track => track.stop());
        audioCtx.close();
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Mic error:", err);
      alert("মাইক্রোফোন অ্যাক্সেস প্রয়োজন (Microphone access needed)");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsProcessing(true);
      setAudioAnalyser(null);
    }
  };

  const processAudio = async (blob: Blob) => {
    const exercise = view === AppView.PRACTICE ? activePracticeItem : activeLesson?.exercises[currentExerciseIndex];
    if (!exercise) return;

    try {
      const result = await analyzeAudio(blob, exercise.arabic, exercise.instructionBangla);
      setFeedback(result);
    } catch (e) {
      setFeedback({ score: 0, feedback: "Error analyzing audio", isCorrect: false });
    } finally {
      setIsProcessing(false);
    }
  };

  const playExerciseAudio = async () => {
    const exercise = view === AppView.PRACTICE ? activePracticeItem : activeLesson?.exercises[currentExerciseIndex];
    if (!exercise || isPlayingAudio) return;

    setIsPlayingAudio(true);
    try {
      await playPronunciation(exercise.arabic);
    } catch (err) {
      console.error("Audio playback error", err);
    } finally {
      setIsPlayingAudio(false);
    }
  };

  const nextExercise = () => {
    if (!activeLesson) return;
    if (currentExerciseIndex < activeLesson.exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setFeedback(null);
    } else {
      setLessons(prev => prev.map(l => l.id === activeLessonId ? { ...l, stars: 3 } : l));
      setView(AppView.RESULT);
    }
  };

  const renderMetricBar = (label: string, value: number, colorClass: string) => (
    <div className="flex-1">
      <div className="flex justify-between items-center mb-1">
        <span className="text-[10px] font-bangla font-bold text-slate-500 uppercase tracking-wider">{label}</span>
        <span className="text-[10px] font-mono font-bold text-slate-400">{value}%</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colorClass} transition-all duration-1000 ease-out`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );

  const renderHome = () => (
    <div className="max-w-md mx-auto min-h-[100dvh] bg-slate-50 flex flex-col">
      <header className="bg-quran-600 text-white p-6 rounded-b-3xl shadow-md sticky top-0 z-20">
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-2xl font-bold font-bangla">কুরআন পড়ুন</h1>
          <div className="flex items-center gap-1 bg-quran-800 px-3 py-1 rounded-full text-sm font-bold">
            <Star size={16} className="text-yellow-400 fill-current" />
            <span>{totalStars}</span>
          </div>
        </div>
        <p className="text-quran-100 font-bangla text-sm">সহজ পদ্ধতিতে শিখুন (Learn easily)</p>
      </header>

      <div className="p-6 flex-1 space-y-6 pb-24">
        {/* Practice Mode Entry */}
        <button 
          onClick={() => setView(AppView.PRACTICE)}
          className="w-full bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm border border-slate-100 transition-all active:scale-95 group"
        >
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <Activity size={24} />
          </div>
          <div className="text-left flex-1">
            <h3 className="font-bangla font-bold text-lg leading-tight text-slate-800">অনুশীলন মোড (Practice Mode)</h3>
            <p className="text-xs text-slate-500 font-bangla">পছন্দমতো যে কোনো অক্ষর প্র্যাকটিস করুন</p>
          </div>
          <ChevronRight className="text-slate-300" />
        </button>

        <div className="space-y-4">
          <h2 className="font-bangla font-bold text-lg text-slate-700">পাঠসমূহ (Lessons)</h2>
          {lessons.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => startLesson(lesson)}
              disabled={lesson.isLocked}
              className={`w-full text-left p-4 rounded-2xl flex items-center justify-between transition-all transform active:scale-95 border-b-4 ${
                lesson.isLocked 
                  ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed' 
                  : 'bg-white border-quran-100 text-slate-800 shadow-sm hover:shadow-md'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${lesson.isLocked ? 'bg-gray-200' : 'bg-quran-100 text-quran-600'}`}>
                  {lesson.isLocked ? <Lock size={20} /> : lesson.stars > 0 ? <CheckCircle2 size={20} className="text-green-600"/> : <BookOpen size={20} />}
                </div>
                <div className="pr-2 overflow-hidden">
                  <h3 className="font-bangla font-bold text-lg leading-tight mb-1 truncate">{lesson.title}</h3>
                  <p className="font-bangla text-xs opacity-70 truncate">{lesson.description}</p>
                </div>
              </div>
              {!lesson.isLocked && (
                <div className="flex items-center gap-2 shrink-0">
                  {lesson.stars > 0 && (
                    <div className="flex">
                      {[...Array(lesson.stars)].map((_, i) => (
                        <Star key={i} size={12} className="text-yellow-400 fill-current" />
                      ))}
                    </div>
                  )}
                  <ChevronRight className="text-quran-500" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPractice = () => {
    // Sub-view: Practice Interaction (the actual mic screen for one item)
    if (activePracticeItem) {
      const exercise = activePracticeItem;
      return (
        <div className="max-w-md mx-auto h-[100dvh] bg-slate-50 flex flex-col relative overflow-hidden">
          <div className="p-4 flex items-center shrink-0 border-b border-slate-100 bg-white">
            <button onClick={() => { setActivePracticeItem(null); setFeedback(null); }} className="p-2 text-slate-400 hover:text-slate-600">
              <ArrowLeft size={24} />
            </button>
            <div className="flex-1 text-center font-bangla font-bold text-slate-700">
              অনুশীলন (Practice)
            </div>
            <div className="w-10" />
          </div>

          <div className="flex-1 flex flex-col items-center px-6 pb-6 overflow-y-auto no-scrollbar pt-6">
            <div className="space-y-2 text-center mb-4 shrink-0">
              <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
                {exercise.makhrajGroup}
              </span>
              <h2 className="font-bangla text-lg md:text-xl font-medium text-slate-700 px-2 leading-relaxed">
                {exercise.instructionBangla}
              </h2>
            </div>

            <div className="flex-1 w-full flex flex-col justify-center items-center min-h-[220px] mb-6">
              <div className="w-full aspect-square max-h-[35vh] bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-quran-50 opacity-50"></div>
                <span className="font-arabic text-8xl md:text-9xl text-slate-800 relative z-10 mb-2 drop-shadow-sm">
                  {exercise.arabic}
                </span>
                <div className="relative z-10 flex flex-col items-center">
                  <span className="font-sans text-slate-400 text-sm font-semibold tracking-[0.2em]">
                    {exercise.transliteration}
                  </span>
                  {exercise.banglaMeaning && (
                    <span className="mt-2 font-bangla text-slate-500 bg-slate-100 px-3 py-1 rounded-full text-xs">
                      {exercise.banglaMeaning}
                    </span>
                  )}
                </div>
                <button 
                  onClick={playExerciseAudio}
                  disabled={isPlayingAudio}
                  className="absolute top-4 right-4 p-3 bg-white/95 hover:bg-white rounded-xl shadow-md text-quran-600 hover:text-quran-700 transition-all transform hover:scale-110 z-20 active:scale-95"
                >
                  <Volume2 size={24} className={isPlayingAudio ? 'animate-pulse' : ''} />
                </button>
              </div>
            </div>

            <div className="w-full shrink-0 min-h-[160px] flex items-center justify-center">
              {feedback ? (
                <div className={`w-full p-5 rounded-2xl border-b-4 animate-in slide-in-from-bottom-4 duration-500 ${
                  feedback.isCorrect ? 'bg-white border-green-500 shadow-xl shadow-green-100' : 'bg-white border-red-400 shadow-xl shadow-red-100'
                }`}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-2 rounded-full ${feedback.isCorrect ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                      {feedback.isCorrect ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                    </div>
                    <div className="text-left flex-1">
                      <h3 className={`text-lg font-bold font-bangla ${feedback.isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                        {feedback.isCorrect ? 'চমৎকার! (Excellent!)' : 'আবার চেষ্টা করুন'}
                      </h3>
                      <p className="text-sm mt-1 text-slate-600 font-bangla leading-relaxed">{feedback.feedback}</p>
                    </div>
                    <div className={`text-2xl font-mono font-black ${feedback.isCorrect ? 'text-green-500' : 'text-red-400'}`}>
                      {feedback.score}%
                    </div>
                  </div>
                  
                  {feedback.metrics && (
                    <div className="flex gap-4 mb-5 p-3 bg-slate-50 rounded-xl border border-slate-100">
                      {renderMetricBar('পরিচ্ছন্নতা', feedback.metrics.clarity, 'bg-blue-400')}
                      {renderMetricBar('সময়জ্ঞান', feedback.metrics.timing, 'bg-amber-400')}
                      {renderMetricBar('মাখরাজ', feedback.metrics.makhraj, 'bg-green-400')}
                    </div>
                  )}
                  
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setFeedback(null)}
                      className="w-full py-3 bg-quran-600 text-white font-bold rounded-xl font-bangla transition-colors shadow-lg active:scale-95"
                    >
                      আবার বলুন (Retry)
                    </button>
                  </div>
                </div>
              ) : (
                <MicrophoneButton 
                  isRecording={isRecording} 
                  isProcessing={isProcessing} 
                  onToggle={isRecording ? stopRecording : startRecording} 
                  analyser={audioAnalyser}
                />
              )}
            </div>
          </div>
        </div>
      );
    }

    // Main Practice View: Selection Grid
    return (
      <div className="max-w-md mx-auto h-[100dvh] bg-slate-50 flex flex-col relative overflow-hidden">
        <header className="bg-white border-b border-slate-200 shrink-0">
          <div className="p-4 flex items-center gap-4">
            <button onClick={() => setView(AppView.HOME)} className="p-2 text-slate-400 hover:text-slate-600">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold font-bangla text-slate-800">অনুশীলন লাইব্রেরি</h1>
          </div>
          
          <div className="px-4 pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="অক্ষর বা শব্দ খুঁজুন..."
                className="w-full bg-slate-100 border-none rounded-xl py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-quran-500 font-bangla text-sm"
                value={practiceSearch}
                onChange={(e) => setPracticeSearch(e.target.value)}
              />
              {practiceSearch && (
                <button 
                  onClick={() => setPracticeSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          <div className="px-4 pb-4 overflow-x-auto no-scrollbar flex gap-2">
            <button 
              onClick={() => setSelectedFilter(null)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                !selectedFilter ? 'bg-quran-600 text-white border-quran-600' : 'bg-white text-slate-500 border-slate-200'
              }`}
            >
              সবগুলো
            </button>
            {makhrajGroups.map(group => (
              <button 
                key={group}
                onClick={() => setSelectedFilter(group)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                  selectedFilter === group ? 'bg-quran-600 text-white border-quran-600' : 'bg-white text-slate-500 border-slate-200'
                }`}
              >
                {group}
              </button>
            ))}
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 grid grid-cols-3 gap-3 content-start">
          {filteredPracticeItems.length > 0 ? (
            filteredPracticeItems.map(item => (
              <button 
                key={item.id}
                onClick={() => setActivePracticeItem(item)}
                className="bg-white p-4 rounded-2xl flex flex-col items-center justify-center shadow-sm border border-slate-100 transition-all hover:shadow-md active:scale-95 group"
              >
                <span className="font-arabic text-3xl mb-1 text-slate-800 group-hover:text-quran-600 transition-colors">{item.arabic}</span>
                <span className="text-[10px] text-slate-400 font-semibold tracking-tighter uppercase">{item.transliteration}</span>
              </button>
            ))
          ) : (
            <div className="col-span-3 py-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <Search size={24} />
              </div>
              <p className="text-slate-500 font-bangla text-sm">কোনো রেজাল্ট পাওয়া যায়নি</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderLesson = () => {
    if (!activeLesson) return null;
    const exercise = activeLesson.exercises[currentExerciseIndex];
    const progress = ((currentExerciseIndex) / activeLesson.exercises.length) * 100;

    return (
      <div className="max-w-md mx-auto h-[100dvh] bg-slate-50 flex flex-col relative overflow-hidden">
        <div className="h-1.5 bg-gray-200 w-full shrink-0">
          <div 
            className="h-full bg-quran-500 transition-all duration-300" 
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="p-4 flex items-center shrink-0">
          <button onClick={() => setView(AppView.HOME)} className="p-2 text-slate-400 hover:text-slate-600">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1 text-center font-bangla font-semibold text-slate-600">
            {currentExerciseIndex + 1} / {activeLesson.exercises.length}
          </div>
          <div className="w-10" />
        </div>

        <div className="flex-1 flex flex-col items-center px-6 pb-6 overflow-y-auto no-scrollbar">
          <div className="space-y-2 text-center mb-4 shrink-0">
            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
              {exercise.makhrajGroup}
            </span>
            <h2 className="font-bangla text-lg md:text-xl font-medium text-slate-700 px-2 leading-relaxed">
              {exercise.instructionBangla}
            </h2>
          </div>

          <div className="flex-1 w-full flex flex-col justify-center items-center min-h-[220px] mb-6">
            <div className="w-full aspect-square max-h-[35vh] bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-quran-50 opacity-50"></div>
              
              <span className="font-arabic text-8xl md:text-9xl text-slate-800 relative z-10 mb-2 drop-shadow-sm">
                {exercise.arabic}
              </span>
              
              <div className="relative z-10 flex flex-col items-center">
                <span className="font-sans text-slate-400 text-sm font-semibold tracking-[0.2em]">
                  {exercise.transliteration}
                </span>
                {exercise.banglaMeaning && (
                  <span className="mt-2 font-bangla text-slate-500 bg-slate-100 px-3 py-1 rounded-full text-xs">
                    {exercise.banglaMeaning}
                  </span>
                )}
              </div>

              <button 
                onClick={playExerciseAudio}
                disabled={isPlayingAudio}
                className="absolute top-4 right-4 p-3 bg-white/95 hover:bg-white rounded-xl shadow-md text-quran-600 hover:text-quran-700 transition-all transform hover:scale-110 z-20 active:scale-95"
              >
                <Volume2 size={24} className={isPlayingAudio ? 'animate-pulse' : ''} />
              </button>
            </div>
          </div>

          <div className="w-full shrink-0 min-h-[160px] flex items-center justify-center">
            {feedback ? (
              <div className={`w-full p-5 rounded-2xl border-b-4 animate-in slide-in-from-bottom-4 duration-500 ${
                feedback.isCorrect ? 'bg-white border-green-500 shadow-xl shadow-green-100' : 'bg-white border-red-400 shadow-xl shadow-red-100'
              }`}>
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-2 rounded-full ${feedback.isCorrect ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    {feedback.isCorrect ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                  </div>
                  <div className="text-left flex-1">
                    <h3 className={`text-lg font-bold font-bangla ${feedback.isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                      {feedback.isCorrect ? 'চমৎকার! (Excellent!)' : 'আবার চেষ্টা করুন'}
                    </h3>
                    <p className="text-sm mt-1 text-slate-600 font-bangla leading-relaxed">{feedback.feedback}</p>
                  </div>
                  <div className={`text-2xl font-mono font-black ${feedback.isCorrect ? 'text-green-500' : 'text-red-400'}`}>
                    {feedback.score}%
                  </div>
                </div>
                
                {/* Metrics Visualization */}
                {feedback.metrics && (
                  <div className="flex gap-4 mb-5 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    {renderMetricBar('পরিচ্ছন্নতা', feedback.metrics.clarity, 'bg-blue-400')}
                    {renderMetricBar('সময়জ্ঞান', feedback.metrics.timing, 'bg-amber-400')}
                    {renderMetricBar('মাখরাজ', feedback.metrics.makhraj, 'bg-green-400')}
                  </div>
                )}
                
                <div className="flex gap-3">
                  <button 
                    onClick={() => setFeedback(null)}
                    className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl font-bangla transition-colors hover:bg-slate-200 active:scale-95"
                  >
                    আবার বলুন
                  </button>
                  {feedback.isCorrect && (
                    <button 
                      onClick={nextExercise}
                      className="flex-[2] py-3 bg-quran-600 hover:bg-quran-700 text-white font-bold rounded-xl shadow-lg shadow-quran-100 font-bangla transition-all active:scale-95"
                    >
                      পরবর্তী (Next)
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <MicrophoneButton 
                isRecording={isRecording} 
                isProcessing={isProcessing} 
                onToggle={isRecording ? stopRecording : startRecording} 
                analyser={audioAnalyser}
              />
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderResult = () => (
    <div className="max-w-md mx-auto min-h-[100dvh] bg-slate-50 flex flex-col items-center justify-center p-8 text-center">
      <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
        <Trophy size={48} className="text-yellow-500" />
      </div>
      <h1 className="text-3xl font-bold font-bangla text-slate-800 mb-2">অভিনন্দন!</h1>
      <p className="text-slate-500 font-bangla mb-8">আপনি এই পাঠটি সম্পন্ন করেছেন</p>
      
      <div className="flex gap-2 mb-10">
        <Star className="text-yellow-400 fill-current w-10 h-10 animate-bounce" style={{ animationDelay: '100ms' }} />
        <Star className="text-yellow-400 fill-current w-14 h-14 animate-bounce" />
        <Star className="text-yellow-400 fill-current w-10 h-10 animate-bounce" style={{ animationDelay: '200ms' }} />
      </div>

      <button 
        onClick={() => setView(AppView.HOME)}
        className="w-full py-4 bg-quran-600 hover:bg-quran-700 text-white font-bold rounded-2xl shadow-xl shadow-quran-100 active:scale-95 transition-all font-bangla"
      >
        ফিরে যান (Back Home)
      </button>
    </div>
  );

  return (
    <div className="font-sans antialiased text-slate-900 bg-slate-100 min-h-screen">
      {view === AppView.HOME && renderHome()}
      {view === AppView.LESSON && renderLesson()}
      {view === AppView.PRACTICE && renderPractice()}
      {view === AppView.RESULT && renderResult()}
    </div>
  );
}