package com.gaminglounge.backend.controller;

import java.util.List;
import java.util.concurrent.CompletableFuture;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gaminglounge.backend.dto.LoginRequest;
import com.gaminglounge.backend.entity.User;
import com.gaminglounge.backend.service.EmailService;
import com.gaminglounge.backend.service.UserService;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "*")
public class UserController {
    private final UserService service;
    private final EmailService emailService;

    public UserController(UserService service, EmailService emailService) {
        this.service = service;
        this.emailService = emailService;
    }

    @PostMapping
    public User saveUser(@RequestBody User user) {

        System.out.println("========== USER REGISTER ==========");
        System.out.println("Username: " + user.getUsername());
        System.out.println("Email: " + user.getEmail());
        System.out.println("DOB: " + user.getDob());
        System.out.println("===================================");

        return service.saveUser(user);
    }

    @GetMapping
    public List<User> getAllUsers() {
        return service.getAllUsers();
    }

    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return service.getUserById(id);
    }

    @PostMapping("/login")
    public User login(@RequestBody LoginRequest request) {

        return service.login(
                request.getUsername(),
                request.getPassword()
        );
    }

    @PutMapping("/{id}")
    public User updateUser(
            @PathVariable Long id,
            @RequestBody User user) {

        return service.updateUser(id, user);
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        service.deleteUser(id);
    }
    @GetMapping("/test-mail")
public String testMail() {

    CompletableFuture.runAsync(() -> {
        emailService.sendEmail(
                "gamesphere.lounge@gmail.com",
                "GameSphere Test Mail",
                "Congratulations! Email integration is working successfully."
        );
    });

    return "Mail Sent Successfully";
}
}