import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, User, Mail, Lock, UserPlus, ArrowLeft, ArrowRight, GraduationCap, ChevronDown } from 'lucide-angular';
import { TranslateModule } from '@ngx-translate/core';
import { University } from '../../models/auth.models';
import { StatsService, DepartmentDTO } from '../../services/stats.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    LucideAngularModule,
    TranslateModule
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit {
  // Icons
  readonly User = User;
  readonly Mail = Mail;
  readonly Lock = Lock;
  readonly ArrowLeft = ArrowLeft;
  readonly ArrowRight = ArrowRight;
  readonly UserPlus = UserPlus;
  readonly GraduationCap = GraduationCap;
  readonly ChevronDown = ChevronDown;

  registerForm: FormGroup;
  error: string = '';
  loading = false;
  universities: University[] = [];
  selectedUniversity: University | null = null;

  // Dynamic departments
  dynamicDepartments: DepartmentDTO[] = [];

  // Years
  years = [
    '1ère Année',
    '2ème Année',
    '3ème Année (PFE)'
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private statsService: StatsService
  ) {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      universityId: [null, Validators.required],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required],
      year: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      terms: [false, Validators.requiredTrue]
    }, { validators: [this.passwordMatchValidator, this.universityDomainValidator.bind(this)] });
  }

  ngOnInit(): void {
    this.loadUniversities();
  }

  private loadUniversities() {
    this.authService.getUniversities().subscribe({
      next: (unis) => {
        this.universities = unis;
        // Auto-select Enicar if found
        const enicar = unis.find(u => u.shortName === 'ENICarthage');
        if (enicar) {
          this.registerForm.patchValue({ universityId: enicar.id });
          this.selectedUniversity = enicar;
        } else if (unis.length > 0) {
          this.registerForm.patchValue({ universityId: unis[0].id });
          this.selectedUniversity = unis[0];
        }
      },
      error: (err) => console.error('Failed to load universities', err)
    });

    this.registerForm.get('universityId')?.valueChanges.subscribe(id => {
      this.selectedUniversity = this.universities.find(u => u.id === id) || null;
      if (this.selectedUniversity) {
        this.loadDepartmentsForUniversity(this.selectedUniversity.id);
      }
    });
  }

  private loadDepartmentsForUniversity(uniId: number) {
    this.statsService.getDepartments(uniId).subscribe({
      next: (depts) => {
        this.dynamicDepartments = depts;
      },
      error: (err) => console.error('Failed to load departments', err)
    });
  }

  universityDomainValidator(g: FormGroup) {
    const email = g.get('email')?.value;
    const universityId = g.get('universityId')?.value;
    const university = this.universities.find(u => u.id === universityId);

    if (email && university) {
      if (!email.toLowerCase().endsWith('@' + university.emailDomain.toLowerCase())) {
        g.get('email')?.setErrors({ invalidDomain: true });
        return { invalidDomain: true };
      }
    }
    return null;
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value
      ? null : { mismatch: true };
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.loading = true;
      const formValue = this.registerForm.value;

      // Map to backend request
      const registerRequest = {
        firstName: formValue.firstName,
        lastName: formValue.lastName,
        email: formValue.email,
        password: formValue.password,
        studentId: 'PENDING',
        universityId: formValue.universityId,
        department: formValue.department,
        year: formValue.year
      };

      this.authService.register(registerRequest).subscribe({
        next: () => {
          // Show success message or redirect
          alert('Account created! Awaiting validation by ENICarthage administration...');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error('Registration error details:', err.error);

          if (err.error && typeof err.error === 'string') {
            this.error = err.error;
          } else if (err.error && err.error.message) {
            this.error = err.error.message;
          } else if (err.status === 403) {
            this.error = 'Access denied. Security blocking or invalid domain.';
          } else {
            this.error = 'Registration failed: ' + (err.error?.message || 'Check your domain or try again.');
          }
          this.loading = false;
        }
      });
    } else {
      this.registerForm.markAllAsTouched();
    }
  }
}

