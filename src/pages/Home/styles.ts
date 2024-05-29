// styles.js
import styled from "styled-components";

export const Container = styled.div`
    display: flex;

    flex-direction: column;

    gap: 16vw;
`;

export const BackGround = styled.div`
    background-color: cadetblue;
    width: 100vw;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;

export const FormQuizz = styled.div`
    width: 400px;
    height: 600px;
    display: flex;
    flex-direction: column;
    align-items: center;
    border: 1px solid #00000f;
    border-radius: 16px;
    background-color: wheat;
`;
