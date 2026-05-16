export interface Message {
    id?: number;
    senderId: number;
    receiverId: number;
    content: string;
    sessionId?: number;
    timestamp?: string;
    isRead?: boolean;
}
