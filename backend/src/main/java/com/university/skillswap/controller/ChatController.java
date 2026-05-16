package com.university.skillswap.controller;

import com.university.skillswap.model.Message;
import com.university.skillswap.model.Session;
import com.university.skillswap.model.SessionParticipant;
import com.university.skillswap.model.User;
import com.university.skillswap.repository.MessageRepository;
import com.university.skillswap.repository.SessionParticipantRepository;
import com.university.skillswap.repository.SessionRepository;
import com.university.skillswap.repository.UserRepository;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/v1/chat")
@RequiredArgsConstructor
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;
    private final SessionRepository sessionRepository;
    private final MessageRepository messageRepository;
    private final UserRepository userRepository;
    private final SessionParticipantRepository participantRepository;

    @MessageMapping("/chat")
    public void processMessage(@Payload MessageDTO messageDTO) {
        User sender = userRepository.findById(messageDTO.getSenderId()).orElseThrow();
        User receiver = userRepository.findById(messageDTO.getReceiverId()).orElseThrow();

        Message message = Message.builder()
                .sender(sender)
                .receiver(receiver)
                .content(messageDTO.getContent())
                .isRead(false)
                .build();

        if (messageDTO.getSessionId() != null) {
            message.setSession(sessionRepository.findById(messageDTO.getSessionId()).orElse(null));
        }

        Message saved = messageRepository.save(message);

        MessageDTO responseDTO = new MessageDTO();
        responseDTO.setId(saved.getId());
        responseDTO.setSenderId(sender.getId());
        responseDTO.setReceiverId(receiver.getId());
        responseDTO.setContent(saved.getContent());
        responseDTO.setSessionId(messageDTO.getSessionId());
        responseDTO.setTimestamp(LocalDateTime.now().toString());
        responseDTO.setIsRead(false);

        String topic = "/topic/messages." + receiver.getId();
        messagingTemplate.convertAndSend(topic, responseDTO);
    }

    @GetMapping("/session/{sessionId}")
    public ResponseEntity<List<MessageDTO>> getChatHistory(@PathVariable("sessionId") Long sessionId) {
        if (sessionId == null) return ResponseEntity.badRequest().build();
        Session session = sessionRepository.findById(sessionId).orElseThrow();
        User user1 = session.getOrganizer();
        
        List<SessionParticipant> participants = participantRepository.findBySession(session);
        User user2 = participants.stream()
            .map(SessionParticipant::getUser)
            .filter(u -> !u.getId().equals(user1.getId()))
            .findFirst()
            .orElse(null);
            
        if (user2 == null) {
            return ResponseEntity.ok(messageRepository.findBySessionIdOrderBySentAtAsc(sessionId).stream().map(this::mapToDTO).toList());
        }
        
        return getChatHistoryBetweenUsers(user1.getId(), user2.getId());
    }

    @GetMapping("/{userId1}/{userId2}")
    public ResponseEntity<List<MessageDTO>> getChatHistoryBetweenUsers(@PathVariable("userId1") Long userId1, @PathVariable("userId2") Long userId2) {
        if (userId1 == null || userId2 == null) return ResponseEntity.badRequest().build();
        User user1 = userRepository.findById(userId1).orElseThrow();
        User user2 = userRepository.findById(userId2).orElseThrow();
        List<Message> messages = messageRepository.findBySenderAndReceiverOrReceiverAndSenderOrderBySentAtAsc(user1, user2, user2, user1);
        return ResponseEntity.ok(messages.stream().map(this::mapToDTO).toList());
    }

    private MessageDTO mapToDTO(Message m) {
        MessageDTO dto = new MessageDTO();
        dto.setId(m.getId());
        dto.setSenderId(m.getSender().getId());
        dto.setReceiverId(m.getReceiver().getId());
        dto.setContent(m.getContent());
        dto.setSessionId(m.getSession() != null ? m.getSession().getId() : null);
        dto.setTimestamp(m.getSentAt() != null ? m.getSentAt().toString() : LocalDateTime.now().toString());
        dto.setIsRead(m.getIsRead());
        return dto;
    }

    @PostMapping("/send")
    public ResponseEntity<Message> sendMessage(@RequestBody SendMessageRequest request) {
        User sender = userRepository.findById(request.getSenderId()).orElseThrow();
        User receiver = userRepository.findById(request.getReceiverId()).orElseThrow();

        Message.MessageBuilder builder = Message.builder()
                .sender(sender)
                .receiver(receiver)
                .content(request.getContent())
                .isRead(false);

        if (request.getSessionId() != null) {
            builder.session(sessionRepository.findById(request.getSessionId()).orElse(null));
        }

        return ResponseEntity.ok(messageRepository.save(builder.build()));
    }

    @Data
    public static class MessageDTO {
        private Long id;
        private Long senderId;
        private Long receiverId;
        private Long sessionId;
        private String content;
        private String timestamp;
        private Boolean isRead;
    }

    @Data
    public static class SendMessageRequest {
        private Long senderId;
        private Long receiverId;
        private Long sessionId;
        private String content;
    }
}
