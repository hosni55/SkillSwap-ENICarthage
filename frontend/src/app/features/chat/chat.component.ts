import { Component, OnInit, OnDestroy } from '@angular/core';
import { ChatService } from '../../core/services/chat.service';
import { AuthService } from '../../services/auth/auth.service';
import { UserService, UserDTO } from '../../services/user.service';
import { Message } from '../../core/models/message.model';
import { Subscription } from 'rxjs';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss']
})
export class ChatComponent implements OnInit, OnDestroy {
  currentUser: any;
  users: UserDTO[] = [];
  selectedUser: UserDTO | null = null;
  messages: Message[] = [];
  newMessage: string = '';
  private messageSubscription: Subscription | null = null;

  constructor(
    private chatService: ChatService,
    private authService: AuthService,
    private userService: UserService
  ) { }

  ngOnInit(): void {
    this.currentUser = this.authService.getUser();
    if (this.currentUser) {
      this.chatService.connect(this.currentUser.userId);
      this.loadUsers();
    }

    this.messageSubscription = this.chatService.messages$.subscribe(msg => {
      if (this.selectedUser && (msg.senderId === this.selectedUser.id || msg.receiverId === this.selectedUser.id)) {
        this.messages.push(msg);
        this.scrollToBottom();
      }
    });
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe(users => {
      this.users = users.filter(u => u.id !== this.currentUser.userId);
    });
  }

  selectUser(user: UserDTO): void {
    this.selectedUser = user;
    this.chatService.getChatHistory(this.currentUser.userId, user.id).subscribe(history => {
      this.messages = history;
      this.scrollToBottom();
    });
  }

  sendMessage(): void {
    if (this.newMessage.trim() && this.selectedUser) {
      const message: Message = {
        senderId: this.currentUser.userId,
        receiverId: this.selectedUser.id,
        content: this.newMessage,
        timestamp: new Date().toISOString()
      };

      this.chatService.sendMessage(message);
      this.messages.push(message);
      this.newMessage = '';
      this.scrollToBottom();
    }
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const chatContainer = document.querySelector('.chat-messages');
      if (chatContainer) {
        chatContainer.scrollTop = chatContainer.scrollHeight;
      }
    }, 100);
  }

  ngOnDestroy(): void {
    if (this.messageSubscription) {
      this.messageSubscription.unsubscribe();
    }
    this.chatService.disconnect();
  }
}
