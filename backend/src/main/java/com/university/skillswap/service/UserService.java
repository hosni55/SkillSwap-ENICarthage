package com.university.skillswap.service;

import com.university.skillswap.model.User;
import com.university.skillswap.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public User updateUser(Long id, User userDetails) {
        User user = getUserById(id);
        user.setFullName(userDetails.getFullName());
        user.setDepartment(userDetails.getDepartment());
        user.setYear(userDetails.getYear());
        user.setBio(userDetails.getBio());
        return userRepository.save(user);
    }

    public User updateProfile(String email, User profileData) {
        User user = getUserByEmail(email);
        user.setFullName(profileData.getFullName());
        user.setDepartment(profileData.getDepartment());
        user.setYear(profileData.getYear());
        user.setBio(profileData.getBio());
        return userRepository.save(user);
    }

    public User updateProfilePicture(String email, String base64Image) {
        User user = getUserByEmail(email);
        user.setProfilePicture(base64Image);
        return userRepository.save(user);
    }
}
