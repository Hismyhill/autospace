import { CreateBookingInput } from './create-booking.input.js'
import { InputType, PartialType } from '@nestjs/graphql'
import { Booking } from 'src/generated/prisma/client.js'

@InputType()
export class UpdateBookingInput extends PartialType(CreateBookingInput) {
  id: Booking['id']
}
