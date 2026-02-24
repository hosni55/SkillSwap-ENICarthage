package com.university.skillswap.repository;

import com.university.skillswap.model.Message;
import com.university.skillswap.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    List<Message> findBySenderIdAndReceiverId(Long senderId, Long receiverId);

    // Find conversation between two users
    List<Message> findBySenderAndReceiverOrReceiverAndSenderOrderBySentAtAsc(User sender, User receiver, User receiver2,
            User sender2);
}
