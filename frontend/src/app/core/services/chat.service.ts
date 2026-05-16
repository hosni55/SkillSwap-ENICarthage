import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, Subject } from 'rxjs';
import { Message } from '../models/message.model';
import { Client, Message as StompMessage } from '@stomp/stompjs';
import * as SockJS_ from 'sockjs-client';
const SockJS = (SockJS_ as any).default || SockJS_;
import { environment } from '../../../environments/environment';
import { ToastService } from '../../services/toast/toast.service';

@Injectable({
    providedIn: 'root'
})
export class ChatService {
    private stompClient: Client | null = null;
    private messageSubject = new Subject<Message>();
    public messages$ = this.messageSubject.asObservable();

    private unreadCountsSubject = new BehaviorSubject<{ [key: number]: number }>({});
    public unreadCounts$ = this.unreadCountsSubject.asObservable();

    constructor(
        private http: HttpClient,
        private toastService: ToastService
    ) { }

    public connect(userId: number): void {
        if (this.stompClient && this.stompClient.connected) return;
        
        console.log('Connecting to WebSocket for user:', userId);
        const socket = new SockJS(`${environment.apiUrl.replace('/api/v1', '')}/ws`);
        this.stompClient = new Client({
            webSocketFactory: () => socket,
            debug: (msg) => console.log(msg),
            onConnect: (frame) => {
                console.log('Connected: ' + frame);
                this.toastService.showToast('success', 'Chat Connected', 'Real-time messaging is active.');
                
                // Subscribe to targeted user topic
                this.stompClient?.subscribe(`/topic/messages.${userId}`, (msg: StompMessage) => {
                    const data = JSON.parse(msg.body);
                    console.log('DEBUG: Received message on topic /topic/messages.' + userId, data);
                    this.messageSubject.next(data);
                });
            },
            onStompError: (frame) => {
                console.error('Broker reported error: ' + frame.headers['message']);
                console.error('Additional details: ' + frame.body);
            }
        });

        this.stompClient.activate();
    }

    public sendMessage(message: Message): void {
        if (this.stompClient && this.stompClient.connected) {
            this.stompClient.publish({
                destination: '/app/chat',
                body: JSON.stringify(message)
            });
        } else {
            console.error('Not connected to WebSocket');
        }
    }

    public incrementUnreadCount(senderId: number): void {
        const counts = this.unreadCountsSubject.value;
        counts[senderId] = (counts[senderId] || 0) + 1;
        this.unreadCountsSubject.next({ ...counts });
    }

    public resetUnreadCount(partnerId: number): void {
        const counts = this.unreadCountsSubject.value;
        delete counts[partnerId];
        this.unreadCountsSubject.next({ ...counts });
    }

    public getChatHistory(sessionId: number): Observable<Message[]> {
        return this.http.get<Message[]>(`${environment.apiUrl}/chat/session/${sessionId}`);
    }

    public getChatHistoryBetweenUsers(user1Id: number, user2Id: number): Observable<Message[]> {
        return this.http.get<Message[]>(`${environment.apiUrl}/chat/${user1Id}/${user2Id}`);
    }

    public disconnect(): void {
        if (this.stompClient) {
            this.stompClient.deactivate();
        }
    }
}
