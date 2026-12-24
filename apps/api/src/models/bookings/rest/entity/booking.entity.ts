import { Booking, BookingStatus } from 'src/generated/prisma/client.js'
import { IsDate, IsString, IsInt } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

export class BookingEntity implements RestrictProperties<
  BookingEntity,
  Booking
> {
  id: number
  pricePerHour: number | null
  totalPrice: number | null
  startTime: Date
  endTime: Date
  vehiceNumber: string
  phoneNumber: string | null
  passcode: string | null
  createdAt: Date
  updatedAt: Date
  customerId: string
  slotId: number
  status: BookingStatus
}
