import { Module } from '@nestjs/common'
import { AdminsService } from './graphql/admins.service.js'
import { AdminsResolver } from './graphql/admins.resolver.js'
import { AdminsController } from './rest/admins.controller.js'

@Module({
  providers: [AdminsResolver, AdminsService],
  exports: [AdminsService],
  controllers: [AdminsController],
})
export class AdminsModule {}
