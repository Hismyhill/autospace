import { CreateBookingTimeLineInput } from './create-booking-timeline.input.js'
import { InputType, PartialType } from '@nestjs/graphql'
import { BookingTimeLine } from 'src/generated/prisma/client.js'

@InputType()
export class UpdateBookingTimeLineInput extends PartialType(
  CreateBookingTimeLineInput,
) {
  id: BookingTimeLine['id']
}
