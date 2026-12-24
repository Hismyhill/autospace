import { Field, InputType, PartialType } from '@nestjs/graphql'
import { $Enums, Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import {
  DateTimeFilter,
  FloatNullableFilter,
  IntFilter,
  StringFilter,
  StringNullableFilter,
} from 'src/generated/prisma/commonInputTypes.js'
import {
  CustomerScalarRelationFilter,
  SlotScalarRelationFilter,
  ValetAssignmentNullableScalarRelationFilter,
} from 'src/generated/prisma/models.js'

@InputType()
export class BookingWhereUniqueInput {
  id: number
}

@InputType()
export class BookingWhereInputStrict implements RestrictProperties<
  BookingWhereInputStrict,
  Prisma.BookingWhereInput
> {
  id: IntFilter<'Booking'>
  pricePerHour: FloatNullableFilter<'Booking'>
  startTime: DateTimeFilter<'Booking'>
  endTime: DateTimeFilter<'Booking'>
  totalPrice: FloatNullableFilter<'Booking'>
  vehiceNumber: StringFilter<'Booking'>
  phoneNumber: StringNullableFilter<'Booking'>
  passcode: StringNullableFilter<'Booking'>
  @Field(() => $Enums.BookingStatus)
  status: Prisma.EnumBookingStatusFilter<'Booking'>
  customerId: StringFilter<'Booking'>
  slotId: IntFilter<'Booking'>
  createdAt: DateTimeFilter<'Booking'>
  updatedAt: DateTimeFilter<'Booking'>
  Customer: CustomerScalarRelationFilter
  Slot: SlotScalarRelationFilter
  ValetAssignment: ValetAssignmentNullableScalarRelationFilter
  BookingTimeLine: Prisma.BookingTimeLineListRelationFilter
  // Todo: Add the below field decorator only to the $Enums types.
  AND: BookingWhereInputStrict[]
  OR: BookingWhereInputStrict[]
  NOT: BookingWhereInputStrict[]
  // @Field(() => $Enums.x)
}
@InputType()
export class BookingWhereInput extends PartialType(BookingWhereInputStrict) {}

@InputType()
export class BookingListRelationFilter {
  every?: BookingWhereInput
  some?: BookingWhereInput
  none?: BookingWhereInput
}

@InputType()
export class BookingRelationFilter {
  is?: BookingWhereInput
  isNot?: BookingWhereInput
}
