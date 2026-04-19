import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StudentsService } from 'src/app/services/students.service';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css'],
})
export class AddStudentComponent {
  newStudent: any = {
    firstName: '',
    lastName: '',
    age: 0,
    gender: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    department: '',
    level: 1,
    GPA: 0.0,
    enrollmentDate: new Date().toISOString().split('T')[0],
    isActive: true,
  };

  constructor(
    private studentService: StudentsService,
    private router: Router,
  ) {}
  onSubmit(): void {
    this.studentService.addStudent(this.newStudent);
    this.router.navigate(['/students']);
  }
}
