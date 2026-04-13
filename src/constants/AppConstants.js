import { AiOutlineAppstoreAdd, AiOutlineHome, AiOutlineSearch } from "react-icons/ai";
import { IMAGE_URL } from "./apiConstants.js";
import { BiLibrary } from "react-icons/bi";
import { MdFavoriteBorder } from "react-icons/md";
import { FiSettings } from "react-icons/fi";
import {FaMapMarkedAlt, FaTrophy} from "react-icons/fa";
import {IoFolderOpen} from "react-icons/io5";
import {CiCirclePlus} from "react-icons/ci";
import {GiBasketballBasket} from "react-icons/gi";
import {PiCourtBasketball} from "react-icons/pi";

// ===========================
// CLE DU LOCAL STORAGE
// ===========================
export const USER_INFOS = "userInfos";

// Logo de l'application
export const IMG_FOND = `${IMAGE_URL}/imagedefond.jpg`
export const IMG_LOGO = `${IMAGE_URL}/logo.png`
export const IMG_CAROUSEL_1 = `${IMAGE_URL}/carousel1.jpg`
export const IMG_CAROUSEL_2 = `${IMAGE_URL}/carousel2.jpg`
export const IMG_CAROUSEL_3 = `${IMAGE_URL}/carousel3.jpg`




export const styleIcon = {width:'25px', height: '25px'};

export const tableIcon = {width:'20px', height: '20px'};


//CONFIG DE LA SIDEBAR
//navigation principal
export const dataAcceuilNav = [
    {title: "Accueil", path: "/", icon: AiOutlineHome},
    {title: "Rechercher", path: "/search", icon: AiOutlineSearch},
]

export const datatCompetitionNavPlayer = [
    {title: "Compétions", path: "/competitions", icon: FaTrophy}
]

export const datatCompetitionNavPresident = [
    {title: "Compétions", path: "/competitions", icon: FaTrophy},
    {title: "Mes inscriptions", path: "/competitions/registration", icon: IoFolderOpen},
    {title: "Crée une compétion", path: "/competitions/new", icon: CiCirclePlus},
]


export const dataCarteNav = [
    {title: "Carte des compétitions", path: "/tournament-map", icon: FaMapMarkedAlt},

]

export const dataClubNav = [
    {title: "Club", path: "/club", icon: GiBasketballBasket},
]

export const dataClubNavPresident = [
    {title: "Club", path: "/club", icon: GiBasketballBasket},
    {title: "Mon Club", path: "/MyClub/:id", icon: PiCourtBasketball},
]

export const dataAdminTournamentNav = [
    {title: "Gestion Compétition", path: "/admin/tournamentCheck", icon: FaTrophy},
    {title: "Gestion Inscription", path: "/admin/tournamentRegistration", icon: IoFolderOpen},
]

// ── Config ──────────────────────────────────────────────────────────────

export const STAT_CARDS = [
    { key: 'pointsScored',       label: 'Points',         icon: '', color: 'green' },
    { key: 'matchesPlayed',      label: 'Matchs joués',   icon: '', color: 'blue' },
    { key: 'wins',               label: 'Victoires',      icon: '', color: 'yellow' },
    { key: 'losses',             label: 'Défaites',       icon: '', color: 'red' },
];

export const SHOOTING_FIELDS = [
    { made: 'twoPointsMade',      att: 'twoPointsAttempted',      label: '2 Points' },
    { made: 'onePointsMade',      att: 'onePointsAttempted',      label: '1 Point' },
    { made: 'freeThrowsMade',     att: 'freeThrowsAttempted',     label: 'Lancers francs' },
];

export const GAME_FIELDS = [
    { key: 'rebounds',       label: 'Rebonds',        icon: '' },
    { key: 'assists',        label: 'Passes déc.',    icon: '' },
    { key: 'steals',         label: 'Interceptions',  icon: '' },
    { key: 'blocks',         label: 'Contres',        icon: '' },
    { key: 'foulsCommitted', label: 'Fautes comm.',   icon: '' },
    { key: 'foulsReceived',  label: 'Fautes reçues',  icon: '' },
];

export const COLORS = {
    green:  'bg-green-500/10 border-green-500/20 text-green-400',
    blue:   'bg-blue-500/10 border-blue-500/20 text-blue-400',
    yellow: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
    red:    'bg-red-500/10 border-red-500/20 text-red-400',
};

