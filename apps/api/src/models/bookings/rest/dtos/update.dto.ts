import { PartialType } from '@nestjs/swagger'
import { CreateBooking } from './create.dto.js'
import { Booking } from 'src/generated/prisma/client.js'

export class UpdateBooking extends PartialType(CreateBooking) {
  id: Booking['id']
}
