package com.gaminglounge.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.gaminglounge.backend.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    Booking findByGameNameAndBookingDateAndBookingTime(
            String gameName,
            String bookingDate,
            String bookingTime);
}