import { Module } from '@nestjs/common'
import { VerificationsResolver } from './graphql/verifications.resolver.js'
import { VerificationsService } from './graphql/verifications.service.js'
import { VerificationsController } from './rest/verifications.controller.js'

@Module({
  providers: [VerificationsResolver, VerificationsService],
  exports: [VerificationsService],
  controllers: [VerificationsController],
})
export class VerificationsModule {}
