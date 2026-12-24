import { InputType, PickType } from '@nestjs/graphql'
import { Booking } from '../entity/booking.entity.js'

@InputType()
export class CreateBookingInput extends PickType(
  Booking,
  [
    'customerId',
    'endTime',
    'passcode',
    'phoneNumber',
    'pricePerHour',
    'slotId',
    'startTime',
    'startTime',
    'status',
    'totalPrice',
    'vehiceNumber',
  ],
  InputType,
) {}
