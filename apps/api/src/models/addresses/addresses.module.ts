import { Module } from '@nestjs/common'
import { AddressesService } from './graphql/addresses.service.js'
import { AddressesResolver } from './graphql/addresses.resolver.js'
import { AddressesController } from './rest/addresses.controller.js'

@Module({
  providers: [AddressesResolver, AddressesService],
  exports: [AddressesService],
  controllers: [AddressesController],
})
export class AddressesModule {}
