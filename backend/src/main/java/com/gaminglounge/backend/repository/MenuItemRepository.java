package com.gaminglounge.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.gaminglounge.backend.entity.MenuItem;

public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
}