import { Field, ObjectType } from '@nestjs/graphql'
import {
  $Enums,
  BookingStatus,
  BookingTimeLine as BookingTimeLineType,
} from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@ObjectType()
export class BookingTimeLine implements RestrictProperties<
  BookingTimeLine,
  BookingTimeLineType
> {
  id: number
  timestamp: Date
  @Field(() => $Enums.BookingStatus)
  status: BookingStatus
  bookingId: number
  @Field({ nullable: true })
  valetId: string | null
  @Field({ nullable: true })
  managerId: string | null
  // Todo Add below to make optional fields optional.
  // @Field({ nullable: true })
}
