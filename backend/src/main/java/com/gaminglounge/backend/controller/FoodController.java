package com.gaminglounge.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gaminglounge.backend.entity.Food;
import com.gaminglounge.backend.service.FoodService;

@RestController
@RequestMapping("/foods")
@CrossOrigin(origins = "*")
public class FoodController {
    private final FoodService service;

    public FoodController(FoodService service) {
        this.service = service;
    }

    @PostMapping
    public Food saveFood(@RequestBody Food food) {
        return service.saveFood(food);
    }

    @GetMapping
    public List<Food> getAllFoods() {
        return service.getAllFoods();
    }

    @GetMapping("/{id}")
    public Food getFoodById(@PathVariable Long id) {
        return service.getFoodById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteFood(@PathVariable Long id) {
        service.deleteFood(id);
    }
}