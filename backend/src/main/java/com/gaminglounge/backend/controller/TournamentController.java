package com.gaminglounge.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.gaminglounge.backend.entity.Tournament;
import com.gaminglounge.backend.service.TournamentService;
@RestController
@CrossOrigin(origins = "*")
public class TournamentController {
    private final TournamentService service;

    public TournamentController(TournamentService service) {
        this.service = service;
    }

    @GetMapping("/tournaments/all")
    public List<Tournament> getAll() {
        return service.getAll();
    }

    @PostMapping("/tournaments")
    public Tournament save(@RequestBody Tournament tournament) {
        return service.save(tournament);
    }
@PutMapping("/tournaments/{id}")
public Tournament update(
        @PathVariable Long id,
        @RequestBody Tournament tournament) {

    return service.update(id, tournament);
}
    @DeleteMapping("/tournaments/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}