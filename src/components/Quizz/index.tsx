// Quizz.js

import React, { useState } from "react";
import { FormControl, RadioGroup, Radio, FormControlLabel, Button } from "@mui/material";
import { BackGround, FormQuizz, Container, Option, OptionWrapper } from "./styles";

const Quizz = ({ question, options, correctAnswer }: any) => {
    const [selectedOption, setSelectedOption] = useState("");
    const [showResult, setShowResult] = useState(false);

    const handleOptionChange = (event: any) => {
        setSelectedOption(event.target.value);
    };

    const handleSubmit = () => {
        setShowResult(true);
    };

    const renderResult = () => {
        if (!showResult) return null;

        return (
            <div>
                <h2>Resposta:</h2>
                <OptionWrapper>
                    {options.map((option: any, index: any) => (
                        <Option
                            key={index}
                            selected={selectedOption === option}
                            correct={selectedOption === correctAnswer}
                        >
                            {selectedOption === option ? <span>&#10004;</span> : <span>&#10006;</span>}
                            <p>{option} {option === correctAnswer && "(correta)"}</p>
                        </Option>
                    ))}
                </OptionWrapper>
            </div>
        );
    };

    return (
        <Container>
            <BackGround>
                <FormQuizz>
                    <h1>{question}</h1>
                    <FormControl component="fieldset">
                        <RadioGroup value={selectedOption} onChange={handleOptionChange}>
                            {options.map((option: any, index: any) => (
                                <FormControlLabel
                                    key={index}
                                    value={option}
                                    control={<Radio />}
                                    label={option}
                                />
                            ))}
                        </RadioGroup>
                    </FormControl>
                    <Button variant="contained" onClick={handleSubmit}>Confirmar</Button>
                    {renderResult()}
                </FormQuizz>
            </BackGround>
        </Container>
    );
};

export default Quizz;
