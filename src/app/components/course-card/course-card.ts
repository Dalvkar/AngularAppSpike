import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-card.html',
  styleUrls: ['./course-card.css'],
})
export class CourseCard {
  @Input() course: any;
  @Output() viewCourse = new EventEmitter<number>();

  selectCourse() {
    this.viewCourse.emit(this.course?.id);
  }
}
