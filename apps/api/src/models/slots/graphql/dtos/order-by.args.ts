import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@InputType()
export class SlotOrderByWithRelationInputStrict implements RestrictProperties<
  SlotOrderByWithRelationInputStrict,
  Prisma.SlotOrderByWithRelationInput
> {
  @Field(() => Prisma.SortOrder)
  id: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  displayName: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  pricePerHour: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  length: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  width: Prisma.SortOrderInput | Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  height: Prisma.SortOrderInput | Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  type: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  garageId: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  createdAt: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  updatedAt: Prisma.SortOrder
  Garage: Prisma.GarageOrderByWithRelationInput
  Bookings: Prisma.BookingOrderByRelationAggregateInput

  // Todo: Add below field decorator to the SortOrder properties.
  // @Field(() => Prisma.SortOrder)
}

@InputType()
export class SlotOrderByWithRelationInput extends PartialType(
  SlotOrderByWithRelationInputStrict,
) {}

@InputType()
export class SlotOrderByRelationAggregateInput {
  @Field(() => Prisma.SortOrder)
  _count?: Prisma.SortOrder
}
