import { Controller, Get } from '@nestjs/common';
import { StudentsService } from './students.service';

@Controller('students')
export class StudentsController {
  constructor(private readonly StudentsService: StudentsService) {}
  @Get()
  getStudents(): string {
    return this.StudentsService.getStudents();
  }
}
