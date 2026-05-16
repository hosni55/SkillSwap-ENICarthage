package com.university.skillswap.repository;

import com.university.skillswap.model.Message;
import com.university.skillswap.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    // Find messages for a specific session
    List<Message> findBySessionIdOrderBySentAtAsc(Long sessionId);

    // Find conversation between two users (excluding session messages)
    List<Message> findBySenderAndReceiverAndSessionIsNullOrderBySentAtAsc(User sender, User receiver);

    // Find conversation between two users
    List<Message> findBySenderAndReceiverOrReceiverAndSenderOrderBySentAtAsc(User sender, User receiver, User receiver2,
            User sender2);
}
