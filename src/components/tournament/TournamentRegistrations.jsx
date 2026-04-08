import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from '../../constants/apiConstants.js';
import RegistrationCard from "../card/RegistrationCard.jsx";
import {useAuthContext} from "../../contexts/AuthContext.jsx";
import {useDispatch, useSelector} from "react-redux";
import {fetchClubByIri} from "../../store/Club/ClubSlice.jsx";
import {fetchTournamentDetails} from "../../store/tournament/tournamentSlice.jsx";

const TOTAL_SLOTS = 16;


const TournamentRegistrations = ({ tournament, registrationIds }) => {
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isOwner, setIsOwner] = useState(false);
    const {clubId} = useAuthContext();
    const {currentClub} = useSelector((state) => state.club);
    const dispatch = useDispatch();

    useEffect(() => {
        if (tournament?.organizerClub) {
            void dispatch(fetchClubByIri(tournament.organizerClub));
        }
    }, [dispatch, tournament?.organizerClub]);

    useEffect(() => {
        if (currentClub?.id && clubId) {
            setIsOwner(currentClub.id === clubId);
        }
    }, [currentClub, clubId]);

    useEffect(() => {
        if (!registrationIds?.length) {
            setLoading(false);
            return;
        }

        const token = localStorage.getItem('token');

        const fetchAll = async () => {
            try {
                const results = await Promise.all(
                    registrationIds.map((iri) => {
                        // iri = "/api/tournament_registrations/1" → on extrait l'id
                        const id = iri.split('/').pop();
                        return axios.get(`${API_URL}/tournament_registrations/${id}`, {
                            headers: { Authorization: `Bearer ${token}` }
                        }).then(r => r.data);
                    })
                );
                setRegistrations(results);
            } catch (err) {
                console.error('Erreur chargement inscriptions:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchAll();
    }, [registrationIds]);

    // On construit un tableau de 16 slots
    const slots = Array.from({ length: TOTAL_SLOTS }, (_, i) => registrations[i] ?? null);



    return (
        <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-zinc-100 font-bold text-base uppercase tracking-wider">
                    Équipes inscrites
                </h2>
                <span className="text-zinc-400 text-sm font-mono">
                    {registrations.length}
                    <span className="text-zinc-600">/16</span>
                </span>
            </div>

            {loading ? (
                <div className="space-y-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="h-12 rounded-xl bg-zinc-800 animate-pulse" />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {slots.map((reg, i) => (
                        <RegistrationCard
                            key={i}
                            registration={reg}
                            index={i}
                            isOwner={isOwner}
                            onStatusChange={() => dispatch(fetchTournamentDetails(tournament.id))}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default TournamentRegistrations;