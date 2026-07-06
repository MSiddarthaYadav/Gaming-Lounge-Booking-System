package com.gaminglounge.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.gaminglounge.backend.entity.MenuItem;
import com.gaminglounge.backend.repository.MenuItemRepository;

@Service
public class MenuItemService {
    private final MenuItemRepository repository;

    public MenuItemService(MenuItemRepository repository) {
        this.repository = repository;
    }

    public List<MenuItem> getAllItems() {
        return repository.findAll();
    }

    public MenuItem save(MenuItem item) {
        return repository.save(item);
    }

    public MenuItem update(Long id, MenuItem item) {

        MenuItem existing = repository.findById(id).orElse(null);

        if (existing != null) {
            existing.setName(item.getName());
            existing.setCategory(item.getCategory());
            existing.setDescription(item.getDescription());
            existing.setPrice(item.getPrice());
            existing.setImage(item.getImage());

            return repository.save(existing);
        }

        return null;
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}