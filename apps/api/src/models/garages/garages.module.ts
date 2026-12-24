import { Module } from '@nestjs/common'
import { GaragesService } from './graphql/garages.service.js'
import { GaragesResolver } from './graphql/garages.resolver.js'
import { GaragesController } from './rest/garages.controller.js'

@Module({
  providers: [GaragesResolver, GaragesService],
  exports: [GaragesService],
  controllers: [GaragesController],
})
export class GaragesModule {}
