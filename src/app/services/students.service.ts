import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StudentsService {
  private initialStudents: Student[] = [
    {
      id: 1,
      firstName: 'Ali',
      lastName: 'Hassan',
      age: 21,
      gender: 'Male',
      email: 'ali.hassan@email.com',
      phone: '01000000000',
      address: '12 Main Street',
      city: 'Cairo',
      country: 'Egypt',
      department: 'Computer Science',
      level: 3,
      GPA: 3.2,
      enrollmentDate: '2023-09-01',
      isActive: true,
    },
    {
      id: 2,
      firstName: 'Sara',
      lastName: 'Ahmed',
      age: 20,
      gender: 'Female',
      email: 'sara.ahmed@email.com',
      phone: '01100000000',
      address: '45 Nile Avenue',
      city: 'Alexandria',
      country: 'Egypt',
      department: 'Information Technology',
      level: 2,
      GPA: 3.7,
      enrollmentDate: '2024-09-01',
      isActive: true,
    },
    {
      id: 3,
      firstName: 'Omar',
      lastName: 'Khalil',
      age: 23,
      gender: 'Male',
      email: 'omar.khalil@email.com',
      phone: '01200000000',
      address: '8 Desert Road',
      city: 'Giza',
      country: 'Egypt',
      department: 'Software Engineering',
      level: 4,
      GPA: 2.9,
      enrollmentDate: '2022-09-01',
      isActive: false,
    },
    {
      id: 4,
      firstName: 'Nour',
      lastName: 'Ibrahim',
      age: 22,
      gender: 'Female',
      email: 'nour.ibrahim@email.com',
      phone: '01300000000',
      address: '33 Lake Street',
      city: 'Mansoura',
      country: 'Egypt',
      department: 'Computer Science',
      level: 3,
      GPA: 3.9,
      enrollmentDate: '2023-09-01',
      isActive: true,
    },
    {
      id: 5,
      firstName: 'Youssef',
      lastName: 'Mostafa',
      age: 24,
      gender: 'Male',
      email: 'youssef.mostafa@email.com',
      phone: '01400000000',
      address: '7 Garden City',
      city: 'Cairo',
      country: 'Egypt',
      department: 'Cybersecurity',
      level: 4,
      GPA: 3.5,
      enrollmentDate: '2021-09-01',
      isActive: true,
    },
    {
      id: 6,
      firstName: 'Layla',
      lastName: 'Farouk',
      age: 19,
      gender: 'Female',
      email: 'layla.farouk@email.com',
      phone: '01500000000',
      address: '22 Port Said Street',
      city: 'Port Said',
      country: 'Egypt',
      department: 'Data Science',
      level: 1,
      GPA: 3.6,
      enrollmentDate: '2025-09-01',
      isActive: true,
    },
  ];
  private studentsSubject = new BehaviorSubject<Student[]>(
    this.initialStudents,
  );
  students$ = this.studentsSubject.asObservable();

  constructor() {}
  getStudents(): Student[] {
    return this.studentsSubject.getValue();
  }
  getStudentById(id: number): Student | undefined {
    return this.studentsSubject.getValue().find((s) => s.id === id);
  }
  addStudent(student: Student): void {
    const current = this.studentsSubject.getValue();
    const newId =
      current.length > 0 ? Math.max(...current.map((s) => s.id)) + 1 : 1;
    const newStudent: Student = { ...student, id: newId };
    this.studentsSubject.next([...current, newStudent]);
  }
  deleteStudent(id: number): void {
    const current = this.studentsSubject.getValue();
    this.studentsSubject.next(current.filter((s) => s.id !== id));
  }
  updateStudent(updated: Student): void {
    const current = this.studentsSubject.getValue();
    this.studentsSubject.next(
      current.map((s) => (s.id === updated.id ? updated : s)),
    );
  }
}
