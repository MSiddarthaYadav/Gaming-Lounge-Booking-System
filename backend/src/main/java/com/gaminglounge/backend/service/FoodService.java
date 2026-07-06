package com.gaminglounge.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.gaminglounge.backend.entity.Food;
import com.gaminglounge.backend.repository.FoodRepository;

@Service
public class FoodService {
    private final FoodRepository repository;

    public FoodService(FoodRepository repository) {
        this.repository = repository;
    }

    public Food saveFood(Food food) {
        return repository.save(food);
    }

    public List<Food> getAllFoods() {
        return repository.findAll();
    }

    public Food getFoodById(long id) {
        return repository.findById(id).orElse(null);
    }

    public void deleteFood(long id) {
        repository.deleteById(id);
    }
}