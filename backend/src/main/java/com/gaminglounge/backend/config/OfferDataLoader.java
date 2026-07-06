package com.gaminglounge.backend.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.gaminglounge.backend.entity.Offer;
import com.gaminglounge.backend.repository.OfferRepository;

@Configuration
public class OfferDataLoader {

    @Bean
    public CommandLineRunner loadOffers(OfferRepository repository) {
        return args -> {

            if (repository.count() > 0) {
                return;
            }

            repository.save(new Offer(
                    1L,
                    "coupon",
                    "10% OFF Gaming",
                    "Valid on all gaming sessions.",
                    "GAME10",
                    10.0,
                    0.0,
                    "2026-12-31",
                    "",
                    true,
                    null,
                    null));

            repository.save(new Offer(
                    2L,
                    "coupon",
                    "20% OFF Food",
                    "Delicious food & snacks discount.",
                    "FOOD20",
                    20.0,
                    0.0,
                    "2026-12-31",
                    "",
                    true,
                    null,
                    null));

            repository.save(new Offer(
                    3L,
                    "birthday",
                    "Special Birthday Discount",
                    "50% OFF on your special day.",
                    "BDAY50",
                    50.0,
                    0.0,
                    "2099-12-31",
                    "",
                    true,
                    null,
                    null));

            repository.save(new Offer(
                    4L,
                    "coupon",
                    "Night Gaming Discount",
                    "15% OFF night gaming (After 10 PM).",
                    "NIGHT15",
                    15.0,
                    0.0,
                    "2026-12-31",
                    "",
                    true,
                    null,
                    null));

            repository.save(new Offer(
                    5L,
                    "combo",
                    "PS5 + Burger Combo",
                    "Save on this combo",
                    "",
                    0.0,
                    0.0,
                    "2026-12-31",
                    "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80",
                    true,
                    499.0,
                    548.0));

            repository.save(new Offer(
                    6L,
                    "combo",
                    "VR + Soft Drink Combo",
                    "Save on this combo",
                    "",
                    0.0,
                    0.0,
                    "2026-12-31",
                    "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=600&q=80",
                    true,
                    599.0,
                    648.0));

            repository.save(new Offer(
                    7L,
                    "combo",
                    "Tourney + Pizza Combo",
                    "Save on this combo",
                    "",
                    0.0,
                    0.0,
                    "2026-12-31",
                    "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
                    true,
                    499.0,
                    598.0));

            repository.save(new Offer(
                    8L,
                    "combo",
                    "Racing + Energy Drink",
                    "Save on this combo",
                    "",
                    0.0,
                    0.0,
                    "2026-12-31",
                    "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=600&q=80",
                    true,
                    499.0,
                    598.0));

            repository.save(new Offer(
                    9L,
                    "coupon",
                    "Weekend Gaming Rush",
                    "Get unlimited arcade access and PC gaming for 4 hours at a massive discount!",
                    "WEEKEND45",
                    35.0,
                    0.0,
                    "2026-12-31",
                    "",
                    true,
                    null,
                    null));

            System.out.println("Offers loaded successfully.");
        };
    }
}