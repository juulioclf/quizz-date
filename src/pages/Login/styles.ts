import styled from "styled-components";

export const BackGround = styled.div`
    background-color: cadetblue;
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;

`;

export const FormLogin = styled.div`

    width: 400px;
    height: 600px;

    display: flex;
    flex-direction: column;
    align-items: center;

    border: 1px solid #00000f;
    border-radius: 16px;

    background-color: wheat;


`;

export const StyledButton = styled.button`
    padding: 10px 20px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: background-color 0.3s ease;

    &:hover {
        background-color: #0056b3;
    }
`;