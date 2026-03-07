import React from 'react';
import Header from "../../components/UI/Header.jsx";
import MyCarousel from '../../components/carousel/MyCarousel.jsx';
import NewsCard from "../../components/card/NewsCard.jsx";
import PlayerHomeLeaderboard from "../../components/leaderboard/PlayerHomeLeaderboard.jsx";

const Home = () => {
    return (
        <div>
            <Header p={'Acceuil'} h1={'Acceuil'} />
            <MyCarousel />
            <h1 className='text-4xl font-bold mt-20 text-white uppercase tracking-widest ml-8'>
                Actualité
            </h1>
            <div className={'flex flex-col w-[calc(100vw-240px)] gap-6 mt-6 px-8'}>
                <NewsCard
                    title="Nouveau tournoi annoncé pour l'été 2026"
                    description="Le club montpellier-street-five a annoncé aujourd'hui l'organisation d'un nouveau tournoi de basketball qui se tiendra cet été. Ce tournoi, qui réunira les meilleures équipes de la région, promet d'être un événement passionnant pour les fans de basketball. Les détails sur les équipes participantes et le calendrier des matchs seront bientôt dévoilés, mais les organisateurs s'attendent déjà à une compétition intense et à une grande affluence de spectateurs."
                    category="Compétition"
                    date="aujourd'hui"
                />
                <NewsCard
                    title="Nouveaur record de points pour un joueur"
                    description="Lors du dernier match, le joueur vedette de l'équipe montpellier-street-five a établi un nouveau record de points en marquant 20 points des 21 de son équipe en une seule partie. Cette performance exceptionnelle a été saluée par les fans et les experts du basketball, qui considèrent ce joueur comme l'un des meilleurs de sa génération. Le club est fier de compter un talent aussi remarquable dans ses rangs et espère que cette performance inspirera les autres joueurs à se surpasser."
                    category="JOUEUR"
                    date="23 Janvier 2026"
                />
                <NewsCard
                    title="Club annonce un nouveau partenariat"
                    description="Le club toulouse-ballers-kings a annoncé aujourd'hui un partenariat stratégique avec la société SportPerf, spécialisée dans les technologies sportives. Ce partenariat vise à améliorer les performances des joueurs grâce à l'utilisation de données avancées et d'analyses approfondies. Les deux parties travailleront ensemble pour développer des solutions innovantes qui bénéficieront à la fois au club et à ses supporters."
                    category="Club"
                    date="12 Mars 2026"
                />

            </div>
            <h1 className='text-4xl font-bold mt-20 text-white uppercase tracking-widest ml-8'>
                Classement
            </h1>
            <div>
                <PlayerHomeLeaderboard />
            </div>
        </div>
    );
};

export default Home;