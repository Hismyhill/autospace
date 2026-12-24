import { Field, HideField, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@InputType()
export class BookingTimeLineOrderByWithRelationInputStrict implements RestrictProperties<
  BookingTimeLineOrderByWithRelationInputStrict,
  Prisma.BookingTimeLineOrderByWithRelationInput
> {
  @Field(() => Prisma.SortOrder)
  id: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  bookingId: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  valetId: Prisma.SortOrder | Prisma.SortOrderInput
  @Field(() => Prisma.SortOrder)
  timestamp: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  managerId: Prisma.SortOrder | Prisma.SortOrderInput
  @Field(() => Prisma.SortOrder)
  status: Prisma.SortOrder

  @HideField()
  Booking: Prisma.BookingOrderByWithRelationInput
  @HideField()
  Valet: Prisma.ValetOrderByWithRelationInput
  @HideField()
  Manager: Prisma.ManagerOrderByWithRelationInput

  // Todo: Add below field decorator to the SortOrder properties.
  // @Field(() => Prisma.SortOrder)
}

@InputType()
export class BookingTimeLineOrderByWithRelationInput extends PartialType(
  BookingTimeLineOrderByWithRelationInputStrict,
) {}

@InputType()
export class BookingTimeLineOrderByRelationAggregateInput {
  @Field(() => Prisma.SortOrder)
  _count?: Prisma.SortOrder
}
