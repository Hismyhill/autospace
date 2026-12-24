import { PartialType } from '@nestjs/swagger'
import { CreateBookingTimeLine } from './create.dto.js'
import { BookingTimeLine } from 'src/generated/prisma/client.js'

export class UpdateBookingTimeLine extends PartialType(CreateBookingTimeLine) {
  id: BookingTimeLine['id']
}
