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

import com.gaminglounge.backend.entity.FoodOrder;
import com.gaminglounge.backend.service.FoodOrderService;

@RestController
@RequestMapping("/food-orders")
@CrossOrigin(origins = "*")
public class FoodOrderController {
    private final FoodOrderService service;

    public FoodOrderController(FoodOrderService service) {
        this.service = service;
    }

    @PostMapping
    public FoodOrder save(@RequestBody FoodOrder order) {
        return service.save(order);
    }
@DeleteMapping("/{id}")
public String deleteFoodOrder(@PathVariable Long id) {
    service.delete(id);
    return "Food order deleted successfully";
}
    @GetMapping
    public List<FoodOrder> getAll() {
        return service.getAll();
    }
}