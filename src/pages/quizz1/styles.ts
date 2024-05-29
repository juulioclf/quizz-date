// styles.js

import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
`;

export const BackGround = styled.div`
    background-color: cadetblue;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
`;

export const FormQuizz = styled.div`
    width: 400px;
    background-color: wheat;
    border: 1px solid #00000f;
    border-radius: 16px;
    padding: 20px;
    margin-top: 20px;
`;

export const OptionWrapper = styled.div`
    display: flex;
    flex-direction: column;
    margin-top: 20px;
`;

export const Option = styled.div<{ selected?: boolean; correct?: boolean; }>`
    display: flex;
    align-items: center;
    padding: 10px;
    border-radius: 8px;
    margin-bottom: 8px;
    background-color: ${({ selected }) => (selected ? "#ffcccc" : "transparent")};
    border: 2px solid ${({ selected, correct }) => (selected ? "#ff4d4d" : (correct ? "green" : "red"))};
    color: ${({ selected }) => (selected ? "#ff4d4d" : "inherit")};

    span {
        margin-right: 8px;
        font-size: 18px;
    }

    p {
        margin: 0;
    }
`;
