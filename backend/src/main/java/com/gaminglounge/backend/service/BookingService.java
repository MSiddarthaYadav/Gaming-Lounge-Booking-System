package com.gaminglounge.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.gaminglounge.backend.entity.Booking;
import com.gaminglounge.backend.repository.BookingRepository;

@Service
public class BookingService {
    private final BookingRepository repository;

    public BookingService(BookingRepository repository) {
        this.repository = repository;
    }

    public Booking saveBooking(Booking booking) {

        Booking existingBooking =
                repository.findByGameNameAndBookingDateAndBookingTime(
                        booking.getGameName(),
                        booking.getBookingDate(),
                        booking.getBookingTime());

        if (existingBooking != null) {
            throw new RuntimeException("Slot already booked!");
        }

        booking.setStatus("Approved");

        return repository.save(booking);
    }

    public List<Booking> getAllBookings() {
        return repository.findAll();
    }
public Booking updateBooking(Booking booking) {

    return repository.save(booking);
}
    public Booking getBookingById(long id) {
        return repository.findById(id).orElse(null);
    }

    public void deleteBooking(long id) {
        repository.deleteById(id);
    }
}