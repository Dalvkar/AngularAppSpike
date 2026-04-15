import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {

  private courses = [
    {
      id: 1,
      title: 'Angular Fundamentals',
      description: 'Introducción a Angular y sus componentes',
      teacher: 'Juan Pérez',
      duration: '4 semanas'
    },
    {
      id: 2,
      title: 'TypeScript Básico',
      description: 'Conceptos básicos de TypeScript',
      teacher: 'María López',
      duration: '3 semanas'
    },
    {
      id: 3,
      title: 'Routing en Angular',
      description: 'Navegación entre componentes',
      teacher: 'Carlos Rojas',
      duration: '2 semanas'
    }
  ];

  getCourses() {
    return this.courses;
  }

  getCourseById(id: number) {
    return this.courses.find(course => course.id === id);
  }
}