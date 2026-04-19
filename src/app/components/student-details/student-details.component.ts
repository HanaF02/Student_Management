import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Student } from 'src/app/models/student.model';
import { StudentsService } from 'src/app/services/students.service';

@Component({
  selector: 'app-student-details',
  templateUrl: './student-details.component.html',
  styleUrls: ['./student-details.component.css'],
})
export class StudentDetailsComponent implements OnInit {
  student: Student | undefined;
  isEditing: boolean = false;
  tempStudent!: Student;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentsService,
  ) {}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.student = this.studentService.getStudentById(id);
    if (!this.student) {
      alert('Student not found!');
      this.router.navigate(['/students']);
    }
  }
  toggleEdit() {
    this.isEditing = true;
    this.tempStudent = { ...this.student! };
  }
  onSave() {
    this.studentService.updateStudent(this.tempStudent);
    this.student = { ...this.tempStudent };
    this.isEditing = false;
  }
}
