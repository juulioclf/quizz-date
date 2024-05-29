// Quizz1.js

import React from "react";
import Quizz from "../../components/Quizz";

export const Quizz1 = () => {
    const question = "Questão 1/5: Qual é a capital da França?";
    const options = ["Paris", "Londres", "Berlim", "Madrid", "Roma"];
    const correctAnswer = "Paris";

    return (
        <Quizz
            question={question}
            options={options}
            correctAnswer={correctAnswer}
        />
    );
};

