import { BookingStatus, BookingTimeLine } from 'src/generated/prisma/client.js'
import { IsDate, IsString, IsInt, IsOptional } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

export class BookingTimeLineEntity implements RestrictProperties<
  BookingTimeLineEntity,
  BookingTimeLine
> {
  id: number
  timestamp: Date
  status: BookingStatus
  bookingId: number
  @IsOptional()
  valetId: string
  @IsOptional()
  managerId: string
}
