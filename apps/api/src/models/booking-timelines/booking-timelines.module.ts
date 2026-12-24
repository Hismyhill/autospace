import { Module } from '@nestjs/common'
import { BookingTimeLinesService } from './graphql/booking-timelines.service.js'
import { BookingTimeLinesResolver } from './graphql/booking-timelines.resolver.js'
import { BookingTimeLinesController } from './rest/booking-timelines.controller.js'

@Module({
  providers: [BookingTimeLinesResolver, BookingTimeLinesService],
  exports: [BookingTimeLinesService],
  controllers: [BookingTimeLinesController],
})
export class BookingTimelinesModule {}
