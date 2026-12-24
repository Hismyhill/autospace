import { InputType, PickType } from '@nestjs/graphql'
import { BookingTimeLine } from '../entity/booking-timeline.entity.js'

@InputType()
export class CreateBookingTimeLineInput extends PickType(
  BookingTimeLine,
  ['bookingId', 'id', 'managerId', 'status', 'timestamp', 'valetId'],
  InputType,
) {}
