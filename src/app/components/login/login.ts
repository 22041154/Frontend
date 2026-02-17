import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-angular';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, LucideAngularModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  // Variables del formulario
  email: string = '';
  password: string = '';
  showPassword = false;
  isLoading = false;

  // Iconos para usar en el HTML
  readonly Mail = Mail;
  readonly Lock = Lock;
  readonly Eye = Eye;
  readonly EyeOff = EyeOff;
  readonly Loader2 = Loader2;

  constructor(private router: Router) {}

  async handleSubmit() {
    this.isLoading = true;

    // Simulamos el delay de 1.5s
    setTimeout(() => {
      this.iniciarSesion();
      this.isLoading = false;
    }, 1500);
  }

  private iniciarSesion() {
    // Lógica de roles basada en el email
    if (this.email === 'admin@sit.edu.mx') {
      localStorage.setItem('userRole', 'Admin');
      this.router.navigate(['/admin']);
    } else if (this.email === 'superadmin@sit.edu.mx') {
      localStorage.setItem('userRole', 'SuperAdmin');
      this.router.navigate(['/super-admin']);
    } else {
      // Por defecto, todos los demás son alumnos
      localStorage.setItem('userRole', 'Alumno');
      this.router.navigate(['/alumno']);
    }
  }
}