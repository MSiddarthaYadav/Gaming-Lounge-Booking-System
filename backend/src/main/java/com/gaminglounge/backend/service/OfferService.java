package com.gaminglounge.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.gaminglounge.backend.entity.Offer;
import com.gaminglounge.backend.repository.OfferRepository;

@Service
public class OfferService {
    private final OfferRepository repository;

    public OfferService(OfferRepository repository) {
        this.repository = repository;
    }

    public List<Offer> getAll() {
        return repository.findAll();
    }

    public Offer save(Offer offer) {
        return repository.save(offer);
    }
public void deleteOffer(Long id) {
    repository.deleteById(id);
}
    public void delete(Long id) {
        repository.deleteById(id);
    }
}