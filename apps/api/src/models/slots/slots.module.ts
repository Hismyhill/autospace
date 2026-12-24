import { Module } from '@nestjs/common'
import { SlotsService } from './graphql/slots.service.js'
import { SlotsResolver } from './graphql/slots.resolver.js'
import { SlotsController } from './rest/slots.controller.js'

@Module({
  providers: [SlotsResolver, SlotsService],
  exports: [SlotsService],
  controllers: [SlotsController],
})
export class SlotsModule {}
