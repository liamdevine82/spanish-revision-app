import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shuffle, CheckCircle2, XCircle, BookOpen, Mic2, RotateCcw } from "lucide-react";

const vocab = [
  { es: "simpático", en: "nice / pleasant", type: "personality" },
  { es: "antipático", en: "unpleasant / mean", type: "personality" },
  { es: "aburrido", en: "boring", type: "personality" },
  { es: "divertido", en: "fun", type: "personality" },
  { es: "torpe", en: "clumsy", type: "personality" },
  { es: "perezoso", en: "lazy", type: "personality" },
  { es: "tonto", en: "silly / stupid", type: "personality" },
  { es: "inteligente", en: "clever / intelligent", type: "personality" },
  { es: "tímido", en: "shy", type: "personality" },
  { es: "alegre", en: "happy", type: "personality" },
  { es: "alto", en: "tall", type: "appearance" },
  { es: "bajo", en: "short", type: "appearance" },
  { es: "delgado", en: "thin", type: "appearance" },
  { es: "gordo", en: "fat", type: "appearance" },
  { es: "guapo", en: "good-looking / handsome", type: "appearance" },
  { es: "feo", en: "ugly", type: "appearance" },
  { es: "joven", en: "young", type: "appearance" },
  { es: "viejo", en: "old", type: "appearance" },
  { es: "musculoso", en: "muscular", type: "appearance" },
  { es: "mediano", en: "average height", type: "appearance" },
  { es: "rubio", en: "blonde", type: "appearance" },
  { es: "calvo", en: "bald", type: "appearance" },
  { es: "barba", en: "beard", type: "appearance" },
  { es: "pelo blanco", en: "white hair", type: "appearance" },
  { es: "muy", en: "very", type: "adverb" },
  { es: "bastante", en: "quite", type: "adverb" },
  { es: "un poco", en: "a bit", type: "adverb" },
  { es: "siempre", en: "always", type: "adverb" },
  { es: "a veces", en: "sometimes", type: "adverb" },
  { es: "a menudo", en: "often", type: "adverb" },
  { es: "rara vez", en: "rarely", type: "adverb" },
  { es: "nunca", en: "never", type: "adverb" },
  { es: "realmente", en: "really", type: "adverb" },
];

const quizBank = [
  { prompt: "What does simpático mean?", answer: "nice / pleasant" },
  { prompt: "Translate 'lazy' into Spanish", answer: "perezoso" },
  { prompt: "Translate 'tall' into Spanish", answer: "alto" },
  { prompt: "What does delgado mean?", answer: "thin" },
  { prompt: "Translate 'ugly' into Spanish", answer: "feo" },
  { prompt: "What does tímido mean?", answer: "shy" },
  { prompt: "Complete: No soy alto; soy ____", answer: "bajo" },
  { prompt: "Complete: Mi hermano es muy ____ porque hace mucho deporte", answer: "musculoso" },
  { prompt: "What does alegre mean?", answer: "happy" },
  { prompt: "Translate 'boring' into Spanish", answer: "aburrido" },
];

const rapLines = [
  ["Soy simpático", "I am nice"],
  ["Soy inteligente", "I am clever"],
  ["A veces tímido", "sometimes shy"],
  ["Pero divertido", "but fun"],
  ["No soy perezoso", "I am not lazy"],
  ["Soy alegre", "I am happy"],
  ["Nunca aburrido", "never boring"],
  ["Siempre listo", "always ready"],
  ["Soy alto o bajo", "I am tall or short"],
  ["Tengo pelo rubio", "I have blonde hair"],
  ["Muy, bastante, un poco", "very, quite, a bit"],
  ["¡Hablo español!", "I speak Spanish!"],
];

function normalise(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export default function SpanishRevisionApp() {
  const [cardIndex, setCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [streak, setStreak] = useState(0);

  const currentCard = vocab[cardIndex];
  const currentQuiz = quizBank[quizIndex];

  const speak = (text, lang = "es-ES") => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const progress = useMemo(() => {
    if (attempts === 0) return 0;
    return Math.round((score / attempts) * 100);
  }, [score, attempts]);

  const nextCard = () => {
    setShowAnswer(false);
    setCardIndex((prev) => (prev + 1) % vocab.length);
  };

  const shuffleCard = () => {
    setShowAnswer(false);
    setCardIndex(Math.floor(Math.random() * vocab.length));
  };

  const checkAnswer = () => {
    const correct = normalise(userAnswer) === normalise(currentQuiz.answer);
    setFeedback(correct ? "correct" : "wrong");
    setAttempts((a) => a + 1);
    if (correct) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  };

  const nextQuiz = () => {
    setUserAnswer("");
    setFeedback(null);
    setQuizIndex((prev) => (prev + 1) % quizBank.length);
  };

  const resetQuiz = () => {
    setScore(0);
    setAttempts(0);
    setStreak(0);
    setQuizIndex(0);
    setUserAnswer("");
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-3">
      <div className="mx-auto max-w-md space-y-4 pb-8">
        <div className="rounded-3xl bg-white p-4 shadow-sm border">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Spanish Revision</h1>
              <p className="text-sm text-slate-600">Mi personalidad y descripciones</p>
            </div>
            <Badge className="rounded-full px-3 py-1 text-sm">iPhone friendly</Badge>
          </div>
        </div>

        <Tabs defaultValue="flashcards" className="w-full">
          <TabsList className="grid w-full grid-cols-3 rounded-2xl h-auto">
            <TabsTrigger value="flashcards" className="rounded-2xl py-2 text-xs">Flashcards</TabsTrigger>
            <TabsTrigger value="quiz" className="rounded-2xl py-2 text-xs">Quiz</TabsTrigger>
            <TabsTrigger value="rap" className="rounded-2xl py-2 text-xs">Rap</TabsTrigger>
          </TabsList>

          <TabsContent value="flashcards" className="mt-4">
            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-lg">Word Card</CardTitle>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" className="rounded-xl" onClick={() => speak(currentCard.es, "es-ES")}>🔊</Button>
                    <Badge variant="secondary" className="capitalize">{currentCard.type}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <button
                  onClick={() => setShowAnswer((s) => !s)}
                  className="w-full rounded-3xl border bg-slate-100 p-6 text-center active:scale-[0.99]"
                >
                  <div className="text-3xl font-bold text-slate-900">{currentCard.es}</div>
                  <div className="mt-3 text-sm text-slate-500">Tap to {showAnswer ? "hide" : "show"} meaning</div>
                  {showAnswer && (
                    <div className="mt-4 text-xl font-semibold text-slate-700">{currentCard.en}</div>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <Button className="rounded-2xl h-12" variant="outline" onClick={shuffleCard}>
                    <Shuffle className="mr-2 h-4 w-4" /> Shuffle
                  </Button>
                  <Button className="rounded-2xl h-12" onClick={nextCard}>
                    Next
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="quiz" className="mt-4">
            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Quick Quiz</CardTitle>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span>Score</span>
                    <span>{score}/{attempts}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span>Streak</span>
                    <span>{streak} 🔥</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-3xl bg-slate-100 p-4 space-y-3">
                  <p className="text-base font-medium text-slate-900">{currentQuiz.prompt}</p>
                  <Button size="sm" variant="outline" className="rounded-xl" onClick={() => speak(currentQuiz.answer, "es-ES")}>🔊 Hear answer</Button>
                </div>

                <Input
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Type your answer"
                  className="h-12 rounded-2xl text-base"
                />

                {feedback && (
                  <div className={`rounded-2xl p-3 text-sm font-medium ${feedback === "correct" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                    {feedback === "correct" ? (
                      <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Correct!</span>
                    ) : (
                      <span className="flex items-center gap-2"><XCircle className="h-4 w-4" /> Correct answer: {currentQuiz.answer}</span>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <Button className="rounded-2xl h-12" onClick={checkAnswer}>Check</Button>
                  <Button className="rounded-2xl h-12" variant="outline" onClick={nextQuiz}>Next</Button>
                </div>

                <Button className="w-full rounded-2xl h-12" variant="ghost" onClick={resetQuiz}>
                  <RotateCcw className="mr-2 h-4 w-4" /> Reset quiz
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rap" className="mt-4">
            <Card className="rounded-3xl shadow-sm">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Mic2 className="h-5 w-5" />
                  <CardTitle className="text-lg">Mini Rap</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {rapLines.map(([es, en], idx) => (
                    <div key={idx} className="rounded-2xl border p-3 flex items-start justify-between gap-3">
                      <div>
                        <div className="font-semibold text-slate-900">{es}</div>
                        <div className="text-sm text-slate-600">{en}</div>
                      </div>
                      <Button size="sm" variant="outline" className="rounded-xl shrink-0" onClick={() => speak(es, "es-ES")}>🔊</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="rounded-3xl shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <BookOpen className="mt-0.5 h-5 w-5 text-slate-600" />
              <div>
                <p className="font-semibold text-slate-900">Speaking helper</p>
                <p className="text-sm text-slate-600 mt-1">
                  Try saying: <span className="font-medium">“Soy alto y divertido, pero a veces tímido.”</span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
