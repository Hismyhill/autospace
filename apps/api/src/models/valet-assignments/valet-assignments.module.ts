import { Module } from '@nestjs/common'
import { ValetAssignmentsService } from './graphql/valet-assignments.service.js'
import { ValetAssignmentsResolver } from './graphql/valet-assignments.resolver.js'
import { ValetAssignmentsController } from './rest/valet-assignments.controller.js'

@Module({
  providers: [ValetAssignmentsResolver, ValetAssignmentsService],
  exports: [ValetAssignmentsService],
  controllers: [ValetAssignmentsController],
})
export class ValetAssignmentsModule {}
