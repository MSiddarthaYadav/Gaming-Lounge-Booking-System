package com.gaminglounge.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.gaminglounge.backend.entity.TournamentRegistration;
import com.gaminglounge.backend.service.TournamentRegistrationService;

@RestController
@CrossOrigin(origins = "*")
public class TournamentRegistrationController {
    private final TournamentRegistrationService service;

    public TournamentRegistrationController(TournamentRegistrationService service) {
        this.service = service;
    }

 @PostMapping("/tournaments/register")
public Object register(
        @RequestBody TournamentRegistration registration) {

    if (service.alreadyRegistered(
            registration.getEmail(),
            registration.getTournamentName())) {

        return "You are already registered for this tournament.";
    }

    System.out.println("Tournament: " + registration.getTournamentName());
    System.out.println("Players Count: " + registration.getPlayersCount());

    return service.save(registration);
}

    @GetMapping("/tournaments")
    public List<TournamentRegistration> getAll() {
        return service.getAll();
    }
    @GetMapping("/tournaments/count/{name}")
public long getCount(@PathVariable String name) {
    return service.getCount(name);
}
    @DeleteMapping("/tournaments/register/{id}")
public void delete(@PathVariable Long id) {
    service.delete(id);
}

}