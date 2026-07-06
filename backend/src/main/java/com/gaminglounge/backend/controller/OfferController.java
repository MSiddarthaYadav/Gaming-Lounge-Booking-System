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

import com.gaminglounge.backend.entity.Offer;
import com.gaminglounge.backend.service.OfferService;

@RestController
@RequestMapping("/offers")
@CrossOrigin(origins = "*")
public class OfferController {
    private final OfferService service;

    public OfferController(OfferService service) {
        this.service = service;
    }

    @GetMapping
    public List<Offer> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Offer save(@RequestBody Offer offer) {
        return service.save(offer);
    }
@PutMapping("/{id}")
public Offer updateOffer(
        @PathVariable Long id,
        @RequestBody Offer offer) {

    offer.setId(id);
    return service.save(offer);
}

@DeleteMapping("/{id}")
public void deleteOffer(
        @PathVariable Long id) {

    service.deleteOffer(id);
}
}