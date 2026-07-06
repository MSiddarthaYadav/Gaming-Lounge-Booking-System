package com.gaminglounge.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.gaminglounge.backend.entity.FoodOrder;

public interface FoodOrderRepository extends JpaRepository<FoodOrder, Long> {

}