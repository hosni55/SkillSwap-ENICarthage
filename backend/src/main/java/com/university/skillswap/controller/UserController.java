package com.university.skillswap.controller;

import com.university.skillswap.model.User;
import com.university.skillswap.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/{id}")
    public ResponseEntity<User> getUser(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }

    @GetMapping("/me")
    public ResponseEntity<User> getCurrentUser(java.security.Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(userService.getUserByEmail(principal.getName()));
    }

    @GetMapping
    public ResponseEntity<java.util.List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @PutMapping("/me")
    public ResponseEntity<User> updateCurrentUser(java.security.Principal principal, @RequestBody User profileData) {
        if (principal == null) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(userService.updateProfile(principal.getName(), profileData));
    }

    @PostMapping("/me/avatar")
    public ResponseEntity<User> uploadAvatar(
            java.security.Principal principal,
            @RequestBody java.util.Map<String, String> body) {
        if (principal == null) {
            return ResponseEntity.status(401).build();
        }
        String base64Image = body.get("image");
        if (base64Image == null || base64Image.isBlank()) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(userService.updateProfilePicture(principal.getName(), base64Image));
    }
}
