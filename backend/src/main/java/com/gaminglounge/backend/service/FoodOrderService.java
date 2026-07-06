package com.gaminglounge.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.gaminglounge.backend.entity.FoodOrder;
import com.gaminglounge.backend.repository.FoodOrderRepository;

@Service
public class FoodOrderService {
    private final FoodOrderRepository repository;

    public FoodOrderService(FoodOrderRepository repository) {
        this.repository = repository;
    }

    public FoodOrder save(FoodOrder order) {
        order.setStatus("Approved");
        return repository.save(order);
    }
public void delete(Long id) {
    repository.deleteById(id);
}
    public List<FoodOrder> getAll() {
        return repository.findAll();
    }
}