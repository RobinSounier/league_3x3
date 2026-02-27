import React, {useState} from 'react';
import {useAuthContext} from "../../contexts/AuthContext.jsx";
import {useNavigate} from "react-router-dom";
import {FiLogOut} from "react-icons/fi";
import {
    dataAcceuilNav, dataCarteNav, dataClubNav, dataClubNavPresident,
    datatCompetitionNavPlayer,
    datatCompetitionNavPresident,
    IMG_LOGO,
    styleIcon
} from "../../constants/AppConstants.js";
import {RiCloseLine} from "react-icons/ri";
import {HiOutlineMenu} from "react-icons/hi";
import Navlinks from "./NavLinks.jsx";


const Logout = () => {
    const {signOut} = useAuthContext();
    const navigate = useNavigate();

    const handleLogout = () => {
        signOut();
        navigate("/");

    }
    return (
        <button onClick={() => {
            const confirmLogout = window.confirm("Etes vous sur de vouloir vous déconnecter");
            if (confirmLogout) {
                handleLogout();
            }
        }} className='link-sidebar flex items-center mt-2 p-2 hover:bg-red-400 hover:rounded-lg'>
            <FiLogOut className="mr-2" style={styleIcon}/>
            déconnexion
        </button>
    )
}

const SideBar = () => {

    const [mobileMenu, setMobileMenu] = useState(false);

    const {userId} = useAuthContext()

    console.log(userId)

    const { roles } = useAuthContext();

    const isPresident = roles?.includes('ROLE_PRESIDENT') || roles?.includes('ROLE_ADMIN');

    return (
        <>
            {/*SIDEBAR POUR LES VUE AU DESSUS DE 768PX*/}
            <div className="hidden sticky md:flex w-56 py-8 px-3 bg-linear-to-b from-slate-900 to-blue-950 justify-between flex-col h-screen border-r border-white/10 shadow-xl">
                <div>
                    <img src={IMG_LOGO} alt="Logo" className="w-full h-14 object-contain mb-8"/>

                    <p className="text-xs uppercase tracking-widest text-white/40 mb-2 px-2">Accueil</p>
                    <Navlinks data={dataAcceuilNav} className={'mb-6'} />

                    <p className="text-xs uppercase tracking-widest text-white/40 mb-2 px-2">Compétition</p>
                    {isPresident
                        ? <Navlinks data={datatCompetitionNavPresident} className={'mb-6'} />
                        : <Navlinks data={datatCompetitionNavPlayer} className={'mb-6'} />
                    }

                    <p className="text-xs uppercase tracking-widest text-white/40 mb-2 px-2">Club</p>
                    {isPresident
                        ? <Navlinks data={dataClubNavPresident} className={'mb-6'} />
                        : <Navlinks data={dataClubNav} className={'mb-6'} />
                    }

                    <p className="text-xs uppercase tracking-widest text-white/40 mb-2 px-2">Carte</p>
                    <Navlinks data={dataCarteNav} className={'mb-6'} />
                </div>

                <Logout/>
            </div>
            <div className="absolute md:hidden block top-6 right-3">
                {mobileMenu ? (
                    <RiCloseLine
                        style={styleIcon}
                        className="text-white mr-2"
                        onClick={() => setMobileMenu(false)}
                    />
                ) : (
                    <HiOutlineMenu
                        style={styleIcon}
                        className="text-white mr-2"
                        onClick={() => setMobileMenu(true)}
                    />
                )}
            </div>
            <div className={`z-20 p-6 absolute top-0 h-screen w-2/3 bg-linear-to-tl from-white_01 to-black backdrop-blur-lg md:hidden smooth-transition duration-500 ${mobileMenu ? 'left-0' : '-left-full'} flex flex-col justify-between`}>
                <div>
                    <img src={IMG_LOGO} alt="Logo spotify" className="w-full h-14 object-contain"/>
                    <h2 className="text-lg text-white font-semibold mt-10">Albums</h2>
                    <h2 className="text-lg text-white font-semibold mt-10">Utilisateur</h2>

                </div>
                {/*ajout du button de déconnexion*/}
                <Logout/>
            </div>

        </>
    );
};

export default SideBar;