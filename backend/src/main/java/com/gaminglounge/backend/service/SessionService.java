package com.gaminglounge.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.gaminglounge.backend.entity.Session;
import com.gaminglounge.backend.repository.SessionRepository;

@Service
public class SessionService {
    private final SessionRepository repository;

    public SessionService(SessionRepository repository) {
        this.repository = repository;
    }

    public Session saveSession(Session session) {
        return repository.save(session);
    }

    public List<Session> getAllSessions() {
        return repository.findAll();
    }

    public Session getSessionById(long id) {
        return repository.findById(id).orElse(null);
    }

    public void deleteSession(long id) {
        repository.deleteById(id);
    }
}