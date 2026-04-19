import { Component } from '@angular/core';
import { map } from 'rxjs';
import { StudentsService } from 'src/app/services/students.service';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css'],
})
export class StudentsComponent {
  constructor(private studentService: StudentsService) {}
  searchTerm: string = '';
  selectedDept: string = '';
  get filteredStudents$() {
    return this.studentService.students$.pipe(
      map((students) =>
        students.filter((s) => {
          const fullName = `${s.firstName} ${s.lastName}`.toLowerCase();
          const matchesName = fullName.includes(this.searchTerm.toLowerCase());
          const matchesDept =
            this.selectedDept === '' || s.department === this.selectedDept;
          return matchesName && matchesDept;
        }),
      ),
    );
  }
  handleDelete(id: number): void {
    if (confirm('Are you sure you want to permanently delete this student?')) {
      this.studentService.deleteStudent(id);
    }
  }
}
