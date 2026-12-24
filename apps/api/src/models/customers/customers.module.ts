import { Module } from '@nestjs/common'
import { CustomersResolver } from './graphql/customers.resolver.js'
import { CustomersController } from './rest/customers.controller.js'
import { CustomersService } from './graphql/customers.service.js'

@Module({
  providers: [CustomersResolver, CustomersService],
  exports: [CustomersService],
  controllers: [CustomersController],
})
export class CustomersModule {}
