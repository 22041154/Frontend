import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Programa {
  id: number;
  nombre: string;
  descripcion: string;
  horas: number;
  estado: string;
}

@Component({
  selector: 'app-panel-alumno',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './panel-alumno.html'
})
export class PanelAlumno implements OnInit {
  
  nombreAlumno: string = '';
  matricula: string = '';
  rolActual: string = '';
  programasDisponibles: Programa[] = [];

  constructor(private router: Router) { }

  ngOnInit(): void {
    const sesionActiva = localStorage.getItem('userRole'); 
    
    if (!sesionActiva || sesionActiva !== 'Alumno') {
      this.router.navigate(['/login']); 
    } else {
      this.rolActual = sesionActiva; 
      
      console.log('Sesión válida para:', this.rolActual);
      this.cargarDatosDelAlumno();
      this.cargarProgramasDisponibles();
    }
  }

  cargarDatosDelAlumno() {
    this.nombreAlumno = 'Juan Pérez';
    this.matricula = '20240001';
    console.log('Datos cargados exitosamente');
  }

  cargarProgramasDisponibles() {
    this.programasDisponibles = [
      {
        id: 1,
        nombre: 'Programa de Servicio Social en Salud',
        descripcion: 'Contribución a programas de salud comunitaria',
        horas: 480,
        estado: 'Disponible'
      },
      {
        id: 2,
        nombre: 'Programa de Educación',
        descripcion: 'Apoyo a programas educativos en comunidades vulnerables',
        horas: 480,
        estado: 'Disponible'
      },
      {
        id: 3,
        nombre: 'Programa de Desarrollo Comunitario',
        descripcion: 'Proyectos de desarrollo local y sostenibilidad',
        horas: 480,
        estado: 'Disponible'
      },
      {
        id: 4,
        nombre: 'Programa de Asistencia Legal',
        descripcion: 'Apoyo en servicios legales para poblaciones en riesgo',
        horas: 480,
        estado: 'Disponible'
      }
    ];
  }

  seleccionarPrograma(programa: Programa) {
    console.log('Programa seleccionado:', programa);
    // Aquí puedes agregar lógica para guardar la selección del programa
  }

  salir() {
    localStorage.removeItem('userRole');
    this.router.navigate(['/login']);
  }
}