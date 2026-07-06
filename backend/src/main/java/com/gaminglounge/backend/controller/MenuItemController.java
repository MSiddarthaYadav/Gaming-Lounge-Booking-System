package com.gaminglounge.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gaminglounge.backend.entity.MenuItem;
import com.gaminglounge.backend.service.MenuItemService;

@RestController
@RequestMapping("/menu-items")
@CrossOrigin(origins = "*")
public class MenuItemController {
    private final MenuItemService service;

    public MenuItemController(MenuItemService service) {
        this.service = service;
    }

    @GetMapping
    public List<MenuItem> getAllItems() {
        return service.getAllItems();
    }

    @PostMapping
    public MenuItem save(@RequestBody MenuItem item) {
        return service.save(item);
    }

    @PutMapping("/{id}")
    public MenuItem update(
            @PathVariable Long id,
            @RequestBody MenuItem item) {

        return service.update(id, item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}