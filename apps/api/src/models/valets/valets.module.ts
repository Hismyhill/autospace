import { Module } from '@nestjs/common'
import { ValetsService } from './graphql/valets.service.js'
import { ValetsResolver } from './graphql/valets.resolver.js'
import { ValetsController } from './rest/valets.controller.js'

@Module({
  providers: [ValetsResolver, ValetsService],
  exports: [ValetsService],
  controllers: [ValetsController],
})
export class ValetsModule {}
