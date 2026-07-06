package com.gaminglounge.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.gaminglounge.backend.entity.TournamentRegistration;

public interface TournamentRegistrationRepository
        extends JpaRepository<TournamentRegistration, Long> {
boolean existsByEmailAndTournamentName(
    String email,
    String tournamentName
);
    @Query("""
        SELECT COALESCE(SUM(t.playersCount),0)
        FROM TournamentRegistration t
        WHERE t.tournamentName = :tournamentName
    """)
   
    long getTotalPlayers(
        @Param("tournamentName") String tournamentName
    );
}

