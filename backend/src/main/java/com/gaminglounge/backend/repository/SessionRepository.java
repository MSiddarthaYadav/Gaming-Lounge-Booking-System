package com.gaminglounge.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.gaminglounge.backend.entity.Session;

public interface SessionRepository extends JpaRepository<Session, Long> {
}