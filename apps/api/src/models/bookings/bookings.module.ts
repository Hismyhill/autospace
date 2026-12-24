import { Module } from '@nestjs/common'
import { BookingsService } from './graphql/bookings.service.js'
import { BookingsResolver } from './graphql/bookings.resolver.js'
import { BookingsController } from './rest/bookings.controller.js'

@Module({
  providers: [BookingsResolver, BookingsService],
  exports: [BookingsService],
  controllers: [BookingsController],
})
export class BookingsModule {}
