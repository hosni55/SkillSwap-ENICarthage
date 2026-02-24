package com.university.skillswap.model.enums;

public enum SessionStatus {
    DRAFT,
    PUBLISHED,
    PENDING, // For backward compatibility / initial state
    AWAITING_MODERATION,
    ACCEPTED, // For backward compatibility
    REJECTED, // For backward compatibility
    FULL,
    IN_PROGRESS,
    COMPLETED,
    CANCELLED
}
