import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { ActivatedRoute, Router } from '@angular/router';
import { SkillService } from '../../services/skill/skill.service';

@Component({
  selector: 'app-add-skill',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatRadioModule
  ],
  templateUrl: './add-skill.component.html',
  styleUrl: './add-skill.component.scss'
})
export class AddSkillComponent {
  skillForm: FormGroup;
  type: 'teach' | 'learn' = 'teach'; // Default
  categories: string[] = [];

  constructor(
    private fb: FormBuilder,
    private skillService: SkillService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.skillForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      category: ['', Validators.required],
      proficiency: ['BEGINNER', Validators.required]
    });

    // Get type from query params
    this.route.queryParams.subscribe(params => {
      if (params['type'] && (params['type'] === 'teach' || params['type'] === 'learn')) {
        this.type = params['type'];
      }
    });

    this.skillService.getCategories().subscribe(cats => this.categories = cats);
  }

  onSubmit() {
    if (this.skillForm.valid) {
      // Logic to find existing skill ID or create new one implies complexity.
      // For now, assuming we select from existing or create new.
      // Simplified: Backend likely needs to handle "find or create skill" logic if we pass name.
      // But my Service expects a `skillId`.
      // I need a way to look up skills first.

      // OPTION: For MVP, I'm assuming the form selects from existing skills?
      // Or I need to create the skill first if it doesn't exist?
      // Let's assume the backend endpoint handles creation if I pass a DTO?
      // Re-checking backend: `UserSkillRequest` takes `skillId`.
      // `SkillController` has `createSkill`? Yes.
      // So flow is: 1. Create/Find Skill -> 2. Link to User.

      // To keep it simple for now, I'll Mock the skill ID or assume the backend can handle it if I changed the DTO.
      // Actually, I'll just error for now saying "Search header required" or similar?
      // Better: In a real app, this would be an autocomplete.
      // I'll make it simple: Assume ID 1 for test or fail. 
      // BETTER PLAN: I will update the backend or service to handle string titles later.
      // For now, I'll log.
      console.log('Form Submitted', this.skillForm.value, this.type);
      alert('This feature requires an autocomplete to select a skill ID. Implementing search next.');
    }
  }
}
