import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { TranslateModule } from '@ngx-translate/core';
import { SessionService, SessionRequest } from '../../services/session.service';
import { SkillDTO } from '../../services/skill/skill.service';

@Component({
    selector: 'app-book-session-dialog',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        MatDatepickerModule,
        MatNativeDateModule,
        TranslateModule
    ],
    templateUrl: './book-session-dialog.component.html',
    styleUrl: './book-session-dialog.component.scss'
})
export class BookSessionDialogComponent {
    bookingForm: FormGroup;
    minDate = new Date();
    times = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
    modes = [
        { value: 'ONLINE', icon: '💻', label: 'Online' },
        { value: 'IN_PERSON', icon: '🏫', label: 'In Person' }
    ];

    constructor(
        private fb: FormBuilder,
        private sessionService: SessionService,
        public dialogRef: MatDialogRef<BookSessionDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: { skill: SkillDTO; teacherId: number; teacherName: string }
    ) {
        this.bookingForm = this.fb.group({
            date: [new Date(), Validators.required],
            time: ['', Validators.required],
            duration: [60],
            mode: ['ONLINE', Validators.required],
            note: ['']
        });
    }

    getInitials(name: string): string {
        if (!name) return '??';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    }

    selectTime(time: string) {
        this.bookingForm.patchValue({ time });
    }

    selectMode(mode: string) {
        this.bookingForm.patchValue({ mode });
    }

    onSubmit() {
        if (this.bookingForm.valid) {
            const formValue = this.bookingForm.value;

            // Combine date and time
            const dateTime = new Date(formValue.date);
            const [hours, minutes] = formValue.time.split(':');
            dateTime.setHours(parseInt(hours), parseInt(minutes));

            const request: SessionRequest = {
                teacherId: this.data.teacherId,
                skillId: this.data.skill.id,
                scheduledTime: dateTime.toISOString(),
                durationMinutes: 60, // Fixed to 1 hour
                mode: formValue.mode,
                note: formValue.note || undefined
            };

            this.sessionService.createSession(request).subscribe({
                next: (sessionId) => {
                    this.dialogRef.close({ success: true, sessionId });
                },
                error: (err) => {
                    console.error('Booking failed', err);
                }
            });
        }
    }

    onCancel() {
        this.dialogRef.close();
    }
}
