import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomersController } from './customers/customers.controller';
import { CustomersService } from './customers/customers.service';
import { ProductsService } from './products/products.service';
import { ProductsController } from './products/products.controller';
import { StudentsModule } from './students/students.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [StudentsModule, UsersModule],
  controllers: [AppController, CustomersController, ProductsController],
  providers: [AppService, CustomersService, ProductsService],
})
export class AppModule {}
