import React from "react";
import LifeBar from "../../components/Profile";
import { BackGround, FormQuizz, Container } from "./styles";
import AnyaButton from "../../components/Button/AnyaButton";

export const Home = () => {
    return (
        <Container>
            <BackGround>
                <LifeBar/>
                <FormQuizz>
                    <h1>Feliz 2 anos amor =)</h1>
                    <h3>espero que se divirta!</h3>

                    <p> essa vida é relacionada à algo que você ganhará, errar uma questão perde 20 de vida.</p>

                    <AnyaButton/>

                </FormQuizz>
            </BackGround>
        </Container>
    )
}
