import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentsService {
  getStudents(): string {
    return 'This action returns all students';
  }
}
