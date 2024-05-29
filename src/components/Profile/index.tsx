import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";

export const LifeBar = () => {
  const [life, setLife] = useState(100); // Inicializando a vida em 100

  const renderHeartIcons = () => {
    const heartIcons = [];
    const numIcons = life / 10; // Calculando o número de ícones de coração com base na vida

    for (let i = 0; i < numIcons; i++) {
      heartIcons.push(<FaHeart key={i} style={{ color: "red" }} />);
    }

    return heartIcons;
  };

  return (
    <div>
      <h2>Elida</h2>
      <div>
        Vida: {life}
      </div>
      <div>
        {renderHeartIcons()}
      </div>
    </div>
  );
};

export default LifeBar;
