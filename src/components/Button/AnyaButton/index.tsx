import React from "react";
import styled from "styled-components";
import { FaHeart } from "react-icons/fa";
import anniaImage from "../../../assets/icons/anya.png"; // Importe a imagem da Annia aqui
import { useNavigate } from "react-router-dom";

const ButtonContainer = styled.button`
  display: flex;
  align-items: center;
  padding: 10px;
  background-color: #ffcccc; /* Cor de fundo fofa de amor */
  border: none;
  border-radius: 20px;
  cursor: pointer;
  gap: 16px;
`;

const HeartIcon = styled(FaHeart)`
  color: #ff4d4d; /* Cor do ícone de coração */
  margin-right: 5px;
`;

const AnniaImage = styled.img`
  width: 30px; /* Ajuste o tamanho da imagem conforme necessário */
  margin-left: 5px;
`;



const AnyaButton = () => {

    const navigate = useNavigate()


    function goToQuizz(e: any) {
        e.preventDefault();   
        
        navigate("/1")
    }

    return (
        <ButtonContainer onClick={(e) => goToQuizz(e)}>
            <AnniaImage src={anniaImage} alt="Annia" />
            <span>Começar</span>
            <HeartIcon />      
        </ButtonContainer>
    );
};

export default AnyaButton;
