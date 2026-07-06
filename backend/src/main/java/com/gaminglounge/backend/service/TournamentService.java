package com.gaminglounge.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.gaminglounge.backend.entity.Tournament;
import com.gaminglounge.backend.repository.TournamentRepository;
@Service
public class TournamentService {
    private final TournamentRepository repository;

    public TournamentService(TournamentRepository repository) {
        this.repository = repository;
    }

    public List<Tournament> getAll() {
        return repository.findAll();
    }

    public Tournament save(Tournament tournament) {
        return repository.save(tournament);
    }

    // ADD THIS HERE
    public Tournament update(Long id, Tournament tournament) {

        Tournament existing = repository.findById(id).orElse(null);

        if (existing == null) {
            return null;
        }

        existing.setTitle(tournament.getTitle());
        existing.setCategory(tournament.getCategory());
        existing.setDate(tournament.getDate());
        existing.setTime(tournament.getTime());
        existing.setPrize(tournament.getPrize());
        existing.setFee(tournament.getFee());
        existing.setJoinedPlayers(tournament.getJoinedPlayers());
        existing.setImage(tournament.getImage());
        existing.setStatus(tournament.getStatus());

        return repository.save(existing);
    }

    public void delete(Long id) {

        System.out.println("Deleting Tournament ID: " + id);

        repository.deleteById(id);

        System.out.println("Delete Completed");
    }
}