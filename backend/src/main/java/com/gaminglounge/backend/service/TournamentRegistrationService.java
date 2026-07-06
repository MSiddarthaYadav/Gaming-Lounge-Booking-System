package com.gaminglounge.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.gaminglounge.backend.entity.TournamentRegistration;
import com.gaminglounge.backend.repository.TournamentRegistrationRepository;

@Service
public class TournamentRegistrationService {
    private final TournamentRegistrationRepository repository;

    public TournamentRegistrationService(TournamentRegistrationRepository repository) {
        this.repository = repository;
    }

    public TournamentRegistration save(TournamentRegistration registration) {
        return repository.save(registration);
    }

    public List<TournamentRegistration> getAll() {
        return repository.findAll();
    }
    public boolean alreadyRegistered(
        String email,
        String tournamentName
) {
    return repository.existsByEmailAndTournamentName(
            email,
            tournamentName
    );
}
public long getCount(String tournamentName) {
    return repository.getTotalPlayers(tournamentName);
}
    public void delete(Long id) {
    repository.deleteById(id);
}
}