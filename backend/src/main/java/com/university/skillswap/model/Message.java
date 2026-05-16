package com.university.skillswap.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "messages")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Message {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "sender_id", nullable = false)
    private User sender;

    @ManyToOne
    @JoinColumn(name = "receiver_id", nullable = false)
    private User receiver;
    
    @ManyToOne
    @JoinColumn(name = "session_id", nullable = true) // Null for direct messages, set for session-specific chats
    private Session session;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String content;

    private Boolean isRead;

    @CreationTimestamp
    private LocalDateTime sentAt;
}
