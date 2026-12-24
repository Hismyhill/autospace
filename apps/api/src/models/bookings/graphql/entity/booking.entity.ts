import { Field, ObjectType } from '@nestjs/graphql'
import {
  $Enums,
  BookingStatus,
  Booking as BookingType,
} from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@ObjectType()
export class Booking implements RestrictProperties<Booking, BookingType> {
  id: number
  @Field(() => $Enums.BookingStatus)
  status: BookingStatus
  createdAt: Date
  updatedAt: Date
  @Field({ nullable: true })
  pricePerHour: number
  totalPrice: number
  startTime: Date
  endTime: Date
  vehiceNumber: string
  @Field({ nullable: true })
  phoneNumber: string
  @Field({ nullable: true })
  passcode: string
  customerId: string
  slotId: number
  // Todo Add below to make optional fields optional.
  // @Field({ nullable: true })
}
