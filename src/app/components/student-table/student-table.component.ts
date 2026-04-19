import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from 'src/app/models/student.model';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.css'],
})
export class StudentTableComponent {
  @Input() students: Student[] = []; 
  @Output() deleteStudent = new EventEmitter<number>();
  onDelete(id: number) {
    this.deleteStudent.emit(id);
  }
}
