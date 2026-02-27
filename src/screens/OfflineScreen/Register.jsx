import React, {useEffect, useState} from 'react';
import { useAuthContext } from "../../contexts/AuthContext.jsx";
import { Link, useNavigate } from "react-router-dom";
import { API_ROOT } from "../../constants/apiConstants.js";
import axios from "axios";
import CustomInput from "../../components/UI/CustomInput.jsx";
import ErrorMessage from "../../components/UI/ErrorMessage.jsx";
import { FadeLoader } from "react-spinners";

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');  // ← ajouté
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [user, setUser] = useState(null);

    const navigate = useNavigate();
    const { signIn } = useAuthContext();

    useEffect(() => {
        //si j'ai un utilisateur en session alors on le redirige sur la route / du routeur online
        if (user) {
            navigate('/')
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMessage('');



        try {
            // Validations front
            if (!email || !password || !passwordConfirm || !firstName || !lastName || !dateOfBirth) {
                setErrorMessage('Veuillez remplir tous les champs');
                return;
            }

            if (password !== passwordConfirm) {
                setErrorMessage('Les mots de passe ne correspondent pas');
                return;
            }

            if (password.length < 8) {
                setErrorMessage('Le mot de passe doit contenir au moins 8 caractères');
                return;
            }

            // Appel register
            const response = await axios.post(`${API_ROOT}/register`, {
                firstname: firstName,
                lastname: lastName,
                email: email,
                password: password,
                dateOfBirth: dateOfBirth
            });

            console.log(response);

            if (response.data?.success === false) {
                setErrorMessage(response.data.message);
                return;
            }

            const token = response.data.token;
            const userData = response.data.user;  // ← depuis la réponse API

            const loggedUser = {
                userId: userData.id,
                email: userData.email,
                firstName: userData.firstName,
                lastName: userData.lastName,
            }

            localStorage.setItem('token', token);
            await signIn(token, loggedUser);

            navigate('/');

        } catch (error) {
            console.error(`Erreur lors de l'inscription:`, error);
            setErrorMessage(error.response?.data?.message || 'Une erreur est survenue, veuillez réessayer.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center w-full min-h-[60vh] px-4 sm:px-6">
            <div className="w-full max-w-md animate-slideup2">
                <div className="text-center mb-8">
                    <h1 className="title-h1">Inscrivez Vous</h1>
                    <p className="text-gray-300 mt-2 text-sm">
                        Accédez au meilleur tournois 3x3 de la région
                    </p>
                </div>
                <form
                    className="w-full rounded-2xl bg-black/60 backdrop-blur-xl border border-white_01 p-8 sm:p-10 shadow-2xl shadow-black_05"
                    onSubmit={handleSubmit}
                >
                    <div className="space-y-1">
                        <CustomInput
                            label={'Prénom'}
                            type={"text"}
                            placeholder={'Votre Prénom'}
                            state={firstName}
                            callable={(e) => setFirstName(e.target.value)}
                        />
                        <CustomInput
                            label={'Nom'}
                            type={"text"}
                            placeholder={'Votre Nom'}
                            state={lastName}
                            callable={(e) => setLastName(e.target.value)}
                        />
                        <CustomInput
                            label={'Email'}
                            type={"email"}
                            placeholder={'Votre@email.com'}
                            state={email}
                            callable={(e) => setEmail(e.target.value)}
                        />
                        <CustomInput
                            label={'Date de naissance'}
                            type={"date"}               // ← champ date
                            placeholder={''}
                            state={dateOfBirth}
                            callable={(e) => setDateOfBirth(e.target.value)}  // retourne déjà YYYY-MM-DD
                        />
                        <CustomInput
                            label={'Mot de Passe'}
                            type={"password"}
                            placeholder={'●●●●●●●●●●●'}
                            state={password}
                            callable={(e) => setPassword(e.target.value)}
                        />
                        <CustomInput
                            label={'Confirmez votre Mot de Passe'}
                            type={"password"}
                            placeholder={'●●●●●●●●●●●'}
                            state={passwordConfirm}
                            callable={(e) => setPasswordConfirm(e.target.value)}
                        />
                    </div>

                    {errorMessage && <ErrorMessage message={errorMessage} />}

                    <div className="mt-8">
                        {isLoading ? (
                            <div className='flex justify-center py-2'>
                                <FadeLoader color="#ffffff" />
                            </div>
                        ) : (
                            <button type="submit" className='main-button'>
                                Confirmer
                            </button>
                        )}
                    </div>

                    <p className="mt-6 text-center text-gray-300 text-sm">
                        Déjà un compte{' '}
                        <Link
                            to={"/"}
                            className='text-green font-semibold hover:text-green_top underline underline-offset-2 transition-colors'
                        >
                            Se connecter
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Register;