import React, { useState } from 'react';
import { useAuthContext } from "../../contexts/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { FiLogOut, FiLogIn, FiUserPlus } from "react-icons/fi";
import {
    dataAcceuilNav, dataAdminTournamentNav, dataCarteNav, dataClubNav, dataClubNavPresident,
    datatCompetitionNavPlayer, datatCompetitionNavPresident,
    IMG_LOGO, styleIcon
} from "../../constants/AppConstants.js";
import { RiCloseLine } from "react-icons/ri";
import { HiOutlineMenu } from "react-icons/hi";
import Navlinks from "./NavLinks.jsx";

const Logout = () => {
    const { signOut } = useAuthContext();
    const navigate = useNavigate();

    const handleLogout = () => {
        signOut();
        navigate("/");
    };

    return (
        <button onClick={() => {
            const confirmLogout = window.confirm("Etes vous sur de vouloir vous déconnecter");
            if (confirmLogout) handleLogout();
        }} className='link-sidebar flex items-center mt-2 p-2 hover:bg-red-400 hover:rounded-lg'>
            <FiLogOut className="mr-2" style={styleIcon} />
            déconnexion
        </button>
    );
};

const LoginButton = () => {
    const navigate = useNavigate();
    return (
        <button onClick={() => navigate("/login")} className='link-sidebar flex items-center mt-2 p-2 hover:bg-green-400 hover:rounded-lg'>
            <FiLogIn className="mr-2" style={styleIcon} />
            connexion
        </button>
    );
};


const RegisterButton = () => {
    const navigate = useNavigate();
    return (
        <button onClick={() => navigate("/register")} className='link-sidebar flex items-center mt-2 p-2 hover:bg-green-400 hover:rounded-lg'>
            <FiUserPlus className="mr-2" style={styleIcon} />
            inscription
        </button>
    );
};

const SideBar = () => {
    const [mobileMenu, setMobileMenu] = useState(false);
    const { roles, isAuthenticated, clubId } = useAuthContext();

    const isPresident = roles?.includes('ROLE_PRESIDENT') || roles?.includes('ROLE_ADMIN');
    const isAdmin = roles?.includes('ROLE_ADMIN');

    const SidebarContent = () => (
        <div>
            <img src={IMG_LOGO} alt="Logo" className="w-full h-14 object-contain mb-8" />

            <p className="text-xs uppercase tracking-widest text-white/40 mb-2 px-2">Accueil</p>
            <Navlinks data={dataAcceuilNav} className={'mb-6'} />

            <p className="text-xs uppercase tracking-widest text-white/40 mb-2 px-2">Compétition</p>
            {isPresident
                ? <Navlinks data={datatCompetitionNavPresident} className={'mb-6'} />
                : <Navlinks data={datatCompetitionNavPlayer} className={'mb-6'} />
            }

            <p className="text-xs uppercase tracking-widest text-white/40 mb-2 px-2">Club</p>
            {isPresident
                ? <Navlinks data={dataClubNavPresident} className={'mb-6'} userId={clubId} />
                : <Navlinks data={dataClubNav} className={'mb-6'} />
            }

            <p className="text-xs uppercase tracking-widest text-white/40 mb-2 px-2">Carte</p>
            <Navlinks data={dataCarteNav} className={'mb-6'} />

            {isAdmin
                ? (
                    <>
                        <p className="text-xs uppercase tracking-widest text-white/40 mb-2 px-2">Admin</p>
                        <Navlinks data={dataAdminTournamentNav} className={'mb-6'} />
                    </>
                )
                : <div></div>
            }
        </div>
    );

    return (
        <>
            {/* SIDEBAR DESKTOP */}
            <div className="hidden md:flex w-56 py-8 px-3 bg-[#18191a] justify-between flex-col h-screen border-r border-white/10 shadow-xl rounded-br-4xl">
                <SidebarContent />

                {/* ✅ Conditionnel selon isAuthenticated */}
                <div>
                    {isAuthenticated ? (
                        <Logout />
                    ) : (
                        <>
                            <LoginButton />
                            <RegisterButton />
                        </>
                    )}
                </div>
            </div>

            {/* BURGER MENU */}
            <div className="absolute md:hidden block top-6 right-3">
                {mobileMenu ? (
                    <RiCloseLine style={styleIcon} className="text-white mr-2" onClick={() => setMobileMenu(false)} />
                ) : (
                    <HiOutlineMenu style={styleIcon} className="text-white mr-2" onClick={() => setMobileMenu(true)} />
                )}
            </div>

            {/* SIDEBAR MOBILE */}
            <div className={`z-20 p-6 absolute top-0 h-screen w-2/3 bg-linear-to-tl from-white_01 to-black backdrop-blur-lg md:hidden smooth-transition duration-500 ${mobileMenu ? 'left-0' : '-left-full'} flex flex-col justify-between`}>
                <SidebarContent />

                <div>
                    {isAuthenticated ? (
                        <Logout />
                    ) : (
                        <>
                            <LoginButton />
                            <RegisterButton />
                        </>
                    )}
                </div>
            </div>
        </>
    );
};

export default SideBar;