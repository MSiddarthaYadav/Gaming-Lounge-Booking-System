package com.gaminglounge.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.gaminglounge.backend.entity.Offer;

public interface OfferRepository extends JpaRepository<Offer, Long> {
}