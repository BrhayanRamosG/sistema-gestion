import { Component, inject, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { FormBuilderService } from 'src/app/core/services/form-builder.service';
import { Router } from '@angular/router';
import { ProfilesApiService } from 'src/app/features/profiles/services/profiles-api.service';
import { Profile } from 'src/app/features/profiles/models/profile.interface';
import { ApiResponse } from 'src/app/core/models/api-response.interface';
import { Product } from 'src/app/features/products/models/product.interface';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent implements OnInit {
  @Input() data?: Product;
  private readonly router = inject(Router);
  registerForm!: FormGroup;
  selectedFile?: File;
  profiles!: ApiResponse<Profile[]>;

  constructor(
    private readonly authService: AuthService,
    private readonly profileService: ProfilesApiService,
    private readonly formBuilderService: FormBuilderService
  ) {}

  ngOnInit(): void {
    const model = {
      name: '',
      profile_id: '',
      phone: '',
      photo: '',
      email: '',
      password: '',
    };
    const rules = {
      name: [Validators.required],
      phone: [Validators.required],
      profile_id: [Validators.required],
      email: [Validators.required, Validators.email],
      password: [Validators.required, Validators.minLength(6)],
    };
    this.registerForm = this.formBuilderService.createFormFromModel(
      model,
      rules
    );

    this.getAllProfiles();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const formData = new FormData();

    for (const [key, value] of Object.entries(this.registerForm.value)) {
      formData.append(key, value as string);
    }

    if (this.selectedFile) {
      formData.append('photo', this.selectedFile);
    }

    const request = formData;

    this.authService.register(request).subscribe({
      next: (res) => {
        this.authService.setToken(res.data);
        this.registerForm.reset();
        this.router.navigate(['/products']);
      },
      error: () => {},
    });
  }

  getAllProfiles() {
    this.profileService.getProfiles().subscribe({
      next: (res) => {
        this.profiles = res;
      },
      error: () => {},
    });
  }
}
