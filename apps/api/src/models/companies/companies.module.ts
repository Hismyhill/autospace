import { Module } from '@nestjs/common'
import { CompaniesService } from './graphql/companies.service.js'
import { CompaniesResolver } from './graphql/companies.resolver.js'
import { CompaniesController } from './rest/companies.controller.js'

@Module({
  providers: [CompaniesResolver, CompaniesService],
  exports: [CompaniesService],
  controllers: [CompaniesController],
})
export class CompaniesModule {}
