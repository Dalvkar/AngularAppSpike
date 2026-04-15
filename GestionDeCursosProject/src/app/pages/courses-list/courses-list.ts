import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CoursesService } from '../../services/courses';
import { CourseCard } from '../../components/course-card/course-card';

@Component({
  selector: 'app-courses-list',
  standalone: true,
  imports: [CommonModule, CourseCard],
  templateUrl: './courses-list.html',
  styleUrls: ['./courses-list.css']
})
export class CoursesListComponent {

  courses: any[] = [];

  constructor(
    private coursesService: CoursesService,
    private router: Router
  ) {
    this.courses = this.coursesService.getCourses();
  }

  onViewCourse(courseId: number) {
    this.router.navigate(['/courses', courseId]);
  }

}