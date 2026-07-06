package com.gaminglounge.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.gaminglounge.backend.entity.Tournament;

public interface TournamentRepository extends JpaRepository<Tournament, Long> {

}