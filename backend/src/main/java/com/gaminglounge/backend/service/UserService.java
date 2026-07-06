package com.gaminglounge.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.gaminglounge.backend.entity.User;
import com.gaminglounge.backend.repository.UserRepository;


@Service
public class UserService {
    private final UserRepository repository;

    public UserService(UserRepository repository) {
        this.repository = repository;
    }

    public User saveUser(User user) {
        return repository.save(user);
    }

    public List<User> getAllUsers() {
        return repository.findAll();
    }

    public User getUserById(long id) {
        return repository.findById(id).orElse(null);
    }
    public void deleteUser(long id) {
        repository.deleteById(id);
    }
    public User updateUser(Long id, User updatedUser) {

    User user = repository.findById(id).orElse(null);

    if (user != null) {
        user.setUsername(updatedUser.getUsername());
user.setEmail(updatedUser.getEmail());
user.setDob(updatedUser.getDob());
user.setAvatar(updatedUser.getAvatar());

        return repository.save(user);
    }

    return null;
}
public User login(String username, String password) {
    return repository.findByUsernameAndPassword(username, password);
}}