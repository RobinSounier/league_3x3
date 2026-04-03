import React, {useEffect, useState} from 'react';
import {useAuthContext} from "../../contexts/AuthContext.jsx";
import {Link, useNavigate} from "react-router-dom";
import {API_ROOT, API_URL} from "../../constants/apiConstants.js";
import axios from "axios";
import ErrorMessage from "../../components/UI/ErrorMessage.jsx";
import CustomInput from "../../components/UI/CustomInput.jsx";
import {FadeLoader} from "react-spinners";
import ButtonLoader from "../../components/loader/ButtonLoader.jsx";
import {IMG_FOND, IMG_LOGO} from "../../constants/AppConstants.js";

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [user, setUser] = useState(null);

    const { signIn } = useAuthContext();

    // on recupère le hook de navigation
    const navigate = useNavigate();


    useEffect(() => {
        //si j'ai un utilisateur en session alors on le redirige sur "/" du router online
        if (user) {
            navigate("/");
        }
    }, [user, navigate]);



    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMessage("");


        try {
            if (email === "" || password === "") {
                setErrorMessage("Tous les champs doivent être remplis");
                return;
            }

            // 1. Login → récupère le token
            const response = await axios.post(`${API_URL}/login_check`, {
                username: email,
                password,
            });

            if (response.data.success === false) {
                setErrorMessage(response.data.message);
                return;
            }

            const token = response.data.token;

            // 2. Récupère les infos complètes de l'user avec le token
            const userResponse = await axios.get(`${API_URL}/me`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            const loggedInUser = {
                userId: userResponse.data.id,
                email: userResponse.data.email,
                firstName: userResponse.data.firstName,
                lastName: userResponse.data.lastName,
                clubId: userResponse.data.clubId,
            };

            // 3. Sauvegarde dans le contexte + localStorage
            await signIn(token, loggedInUser);
            setUser(loggedInUser);

        } catch (error) {
            console.log(`Erreur lors de la connexion: ${error}`);
            setErrorMessage("Email et/ou mot de passe incorrect");
        } finally {
            setIsLoading(false);
        }
    }



    return (
        <div className="flex flex-col w-[calc(100vw-224px)] h-screen items-center px-4 bg-black  bg-center bg-cover" style={{ backgroundImage: `url(${IMG_FOND})` }}>
            <div className="w-[calc(100vw-224px)] md:w-3/4 lg:w-1/2 h-screen flex flex-col justify-center items-center bg-black/90">
                <div className="w-[calc(100vw-224px)] flex justify-center items-center py-8 rounded-lg">
                    <img src={`${IMG_LOGO}`} alt="logo Spotify" className="h-48" />
                </div>
                <div className="flex justify-center items-center px-4 w-full rounded-lg mt-4">
                    <div className="flex flex-col items-center justify-center w-full min-h-[60vh] px-4 sm:px-6">
                        <div className="w-full max-w-md animate-slideup2">
                            <div className="text-center mb-8">
                                <h1 className="title-h1">Connectez vous</h1>
                                <p className="text-gray-300 mt-2 text-sm">
                                    Accédez au meilleur tournois 3x3 de la région
                                </p>
                            </div>

                            {/* formulaire */}
                            <form
                                onSubmit={handleSubmit}
                                className="w-full rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 p-8 sm:p-10 shadow-2xl shadow-black_05"
                            >
                                <div className="space-y-1">
                                    <CustomInput
                                        label={"Saisir votre email"}
                                        type={"email"}
                                        placeholder="votre@email.com" // propriété optionnelle
                                        state={email}
                                        callable={(event) => setEmail(event.target.value)}
                                    />
                                    <CustomInput
                                        label={"Saisir votre mot de passe"}
                                        type={"password"}
                                        placeholder="********" // propriété optionnelle
                                        state={password}
                                        callable={(event) => setPassword(event.target.value)}
                                    />
                                </div>

                                {errorMessage && <ErrorMessage message={errorMessage} />}

                                <div className="mt-8">
                                    {isLoading ? (
                                        <div className="flex justify-center py-2">
                                            <ButtonLoader />
                                        </div>
                                    ) : (
                                        <button className="main-button" type="submit">
                                            Se connecter
                                        </button>
                                    )}
                                </div>

                                <p className="mt-6 text-center text-gray-300 text-sm">
                                    Pas encore de compte ?{" "}
                                    <Link
                                        to={"/register"}
                                        className="text-blue font-semibold hover:text-blue-hover underline underline-offset-2 transition-colors"
                                    >
                                        Créer un compte
                                    </Link>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Login;