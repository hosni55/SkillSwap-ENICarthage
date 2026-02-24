package com.university.skillswap.controller;

import com.university.skillswap.model.Message;
import com.university.skillswap.model.User;
import com.university.skillswap.repository.MessageRepository;
import com.university.skillswap.repository.UserRepository;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/chat")
@RequiredArgsConstructor
public class ChatController {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;

    @GetMapping("/{userId1}/{userId2}")
    public ResponseEntity<List<Message>> getChatHistory(@PathVariable Long userId1, @PathVariable Long userId2) {
        User user1 = userRepository.findById(userId1).orElseThrow();
        User user2 = userRepository.findById(userId2).orElseThrow();
        return ResponseEntity.ok(messageRepository.findBySenderAndReceiverOrReceiverAndSenderOrderBySentAtAsc(user1,
                user2, user1, user2));
    }

    @PostMapping("/send")
    public ResponseEntity<Message> sendMessage(@RequestBody SendMessageRequest request) {
        User sender = userRepository.findById(request.getSenderId()).orElseThrow();
        User receiver = userRepository.findById(request.getReceiverId()).orElseThrow();

        Message message = Message.builder()
                .sender(sender)
                .receiver(receiver)
                .content(request.getContent())
                .isRead(false)
                .build();
        return ResponseEntity.ok(messageRepository.save(message));
    }

    @Data
    public static class SendMessageRequest {
        private Long senderId;
        private Long receiverId;
        private String content;
    }
}
