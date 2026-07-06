package com.gaminglounge.backend.controller;

import java.util.concurrent.CompletableFuture;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gaminglounge.backend.dto.OrderEmailRequest;
import com.gaminglounge.backend.service.EmailService;

@RestController
@RequestMapping("/email")
@CrossOrigin(origins = "*")
public class EmailController {
    private final EmailService emailService;

    public EmailController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping("/order-confirmation")
    public String sendOrderConfirmation(
            @RequestBody OrderEmailRequest request) {

        // Explicitly offload to a background thread to return response instantly
        CompletableFuture.runAsync(() -> {
            emailService.sendOrderConfirmation(request);
        });

        return "Order confirmation email sent successfully";
    }
}