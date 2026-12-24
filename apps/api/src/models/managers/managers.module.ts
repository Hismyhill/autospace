import { Module } from '@nestjs/common'
import { ManagersService } from './graphql/managers.service.js'
import { ManagersResolver } from './graphql/managers.resolver.js'
import { ManagersController } from './rest/managers.controller.js'

@Module({
  providers: [ManagersResolver, ManagersService],
  exports: [ManagersService],
  controllers: [ManagersController],
})
export class ManagersModule {}
