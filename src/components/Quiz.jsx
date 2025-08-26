import { useCallback, useState } from "react"
import QUESTIONS from '../questions.js'
import completeImg from '../assets/quiz-complete.png'
import Question from "./Question.jsx";

export default function Quiz() {

    const [userAnswer, setUserAnswer] = useState([])
    const activeQuestionIndex = userAnswer.length;
    const quizIsComplete = activeQuestionIndex === QUESTIONS.length;


    const handleSelectAnswer = useCallback(function handleSelectAnswer(answer) {
        setUserAnswer((prevAnswers) => [...prevAnswers, answer]);
    }, []);

    const handleSkipQuestion = useCallback(() => { handleSelectAnswer(null) }, [handleSelectAnswer]);

    if (quizIsComplete) {
        return (
            <div id='summary'>
                <img src={completeImg} alt="Quiz Complete" />
                <h2>Quiz Complete</h2>
            </div>
        );
    }



    return (
        <div id="quiz">
            <Question
                key={activeQuestionIndex}
                index={activeQuestionIndex}
                onSelectAnswer={handleSelectAnswer}
                onSkipAnswer={handleSkipQuestion}
            />
        </div>
    );
}