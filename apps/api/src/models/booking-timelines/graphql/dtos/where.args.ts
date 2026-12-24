import { Field, HideField, InputType, PartialType } from '@nestjs/graphql'
import { $Enums, BookingStatus, Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import {
  DateTimeFilter,
  IntFilter,
  StringNullableFilter,
} from 'src/generated/prisma/commonInputTypes.js'
import type {
  BookingScalarRelationFilter,
  ManagerNullableScalarRelationFilter,
  ValetNullableScalarRelationFilter,
} from 'src/generated/prisma/models.js'

@InputType()
export class BookingTimeLineWhereUniqueInput {
  id: number
}

@InputType()
export class BookingTimeLineWhereInputStrict implements RestrictProperties<
  BookingTimeLineWhereInputStrict,
  Prisma.BookingTimeLineWhereInput
> {
  id: IntFilter<'BookingTimeLine'>
  bookingId: IntFilter<'BookingTimeLine'>
  managerId: StringNullableFilter<'BookingTimeLine'>
  @HideField()
  Manager: ManagerNullableScalarRelationFilter
  @HideField()
  Booking: BookingScalarRelationFilter
  timestamp: DateTimeFilter<'BookingTimeLine'>
  valetId: StringNullableFilter<'BookingTimeLine'>
  @HideField()
  Valet: ValetNullableScalarRelationFilter
  @Field(() => $Enums.BookingStatus)
  status: Prisma.EnumBookingStatusFilter<'BookingTimeLine'>
  // Todo: Add the below field decorator only to the $Enums types.
  // @Field(() => $Enums.x)

  AND: BookingTimeLineWhereInputStrict[]
  OR: BookingTimeLineWhereInputStrict[]
  NOT: BookingTimeLineWhereInputStrict[]
}

@InputType()
export class BookingTimeLineWhereInput extends PartialType(
  BookingTimeLineWhereInputStrict,
) {}

@InputType()
export class BookingTimeLineListRelationFilter {
  every?: BookingTimeLineWhereInput
  some?: BookingTimeLineWhereInput
  none?: BookingTimeLineWhereInput
}

@InputType()
export class BookingTimeLineRelationFilter {
  is?: BookingTimeLineWhereInput
  isNot?: BookingTimeLineWhereInput
}
