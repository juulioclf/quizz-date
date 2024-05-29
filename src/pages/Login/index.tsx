import React, { useState } from "react";
import { BackGround, FormLogin, StyledButton } from "./styles";
import { InputLogin } from "../../components/Input/InputLogin";
import { useNavigate } from "react-router-dom";
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import HelpIcon from '@mui/icons-material/Help';

export const Login = () => {
    const navigate = useNavigate()
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [sendedForm, setSendedForm] = useState(false);
    const [errorLogin, setErrorLogin] = useState(false);
    const [errorPassword, setErrorPassword] = useState(false);
    const [openModal, setOpenModal] = useState(false);
    var count = 0

    const handleLoginChange = (event: any) => {
        setLogin(event.target.value);
        setErrorLogin(false); // Reseta o erro quando o usuário começa a digitar novamente
    };

    const handlePasswordChange = (event: any) => {
        setPassword(event.target.value);
        setErrorPassword(false); // Reseta o erro quando o usuário começa a digitar novamente
    };

    const handleSubmit = (e: any) => {
        e.preventDefault()
        count = count + 1
        setSendedForm(true); // Define sendedForm como true quando o formulário é submetido

        // Validação dos campos de login e senha
        if (login.toLocaleLowerCase() !== "elidaomendes") {
            setErrorLogin(true);
        } else {
            setErrorLogin(false);
        }

        if (password !== "Elidamendes8485") {
            setErrorPassword(true);
        } else {
            setErrorPassword(false);
        }

        console.log(errorLogin, errorPassword);

        if (login.toLocaleLowerCase() === "elidaomendes" && password === "Elidamendes8485") {
            navigate("/home")
        }

    };

    const handleOpenModal = () => {
        setOpenModal(true);
    };

    const handleCloseModal = () => {
        setOpenModal(false);
    };

    return (
        <BackGround>
            <FormLogin>
                <h1>Bem-vinda, Elida Mendes</h1>
                <h1>QuizzDate</h1>

                <InputLogin
                    error={errorLogin}
                    value={login}
                    onChange={handleLoginChange}
                    helperMessage={"errou o login... mds"}
                />
                <InputLogin
                    error={errorPassword}
                    value={password}
                    onChange={handlePasswordChange}
                    helperMessage={"errou a senha.."}
                />

                <StyledButton onClick={(e: any) => handleSubmit(e)}> enviar</StyledButton>

                {/* Botão de interrogação */}
                <IconButton onClick={handleOpenModal}>
                    <HelpIcon />
                </IconButton>

                {/* Modal */}
                <Dialog open={openModal} onClose={handleCloseModal}>
                    <DialogContent>
                        Você tem que olhar em volta da mesa, há uma dica em um objeto que normalmente não fica nela...
                    </DialogContent>
                </Dialog>
            </FormLogin>
        </BackGround>
    );
};
