import { OmitType } from '@nestjs/swagger'
import { BookingTimeLineEntity } from '../entity/booking-timeline.entity.js'

export class CreateBookingTimeLine extends OmitType(BookingTimeLineEntity, [
  'timestamp',
  'id',
]) {}
