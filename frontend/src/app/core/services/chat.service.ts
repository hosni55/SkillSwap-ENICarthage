import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, Subject } from 'rxjs';
import { Message } from '../models/message.model';
import { Client, Message as StompMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ChatService {
    private stompClient: Client | null = null;
    private messageSubject = new Subject<Message>();
    public messages$ = this.messageSubject.asObservable();

    constructor(private http: HttpClient) { }

    public connect(userId: number): void {
        const socket = new SockJS(`${environment.apiUrl.replace('/api/v1', '')}/ws`);
        this.stompClient = new Client({
            webSocketFactory: () => socket,
            debug: (msg) => console.log(msg),
            onConnect: (frame) => {
                console.log('Connected: ' + frame);
                this.stompClient?.subscribe(`/user/${userId}/queue/messages`, (msg: StompMessage) => {
                    this.messageSubject.next(JSON.parse(msg.body));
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

    public getChatHistory(user1Id: number, user2Id: number): Observable<Message[]> {
        return this.http.get<Message[]>(`${environment.apiUrl}/messages/${user1Id}/${user2Id}`);
    }

    public disconnect(): void {
        if (this.stompClient) {
            this.stompClient.deactivate();
        }
    }
}
