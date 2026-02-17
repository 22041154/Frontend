import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-panel-super-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './panel-super-admin.html',
  styleUrl: './panel-super-admin.css',
})
export class PanelSuperAdmin implements OnInit {
  rolActual: string = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const sesionActiva = localStorage.getItem('userRole');
    
    if (!sesionActiva || sesionActiva !== 'SuperAdmin') {
      this.router.navigate(['/login']);
    } else {
      this.rolActual = sesionActiva;
      console.log('Sesión válida para:', this.rolActual);
    }
  }

  salir() {
    localStorage.removeItem('userRole');
    this.router.navigate(['/login']);
  }
}
