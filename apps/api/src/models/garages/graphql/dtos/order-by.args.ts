import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@InputType()
export class GarageOrderByWithRelationInputStrict implements RestrictProperties<
  GarageOrderByWithRelationInputStrict,
  Prisma.GarageOrderByWithRelationInput
> {
  @Field(() => Prisma.SortOrder)
  id: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  displayName: Prisma.SortOrder | Prisma.SortOrderInput
  @Field(() => Prisma.SortOrder)
  description: Prisma.SortOrder | Prisma.SortOrderInput
  @Field(() => Prisma.SortOrder)
  images: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  companyId: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  createdAt: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  updatedAt: Prisma.SortOrder

  Slots: Prisma.SlotOrderByRelationAggregateInput
  Reviews: Prisma.ReviewOrderByRelationAggregateInput
  Company: Prisma.CompanyOrderByWithRelationInput
  Address: Prisma.AddressOrderByWithRelationInput
  Verification: Prisma.VerificationOrderByWithRelationInput
  // Todo: Add below field decorator to the SortOrder properties.
  // @Field(() => Prisma.SortOrder)
}

@InputType()
export class GarageOrderByWithRelationInput extends PartialType(
  GarageOrderByWithRelationInputStrict,
) {}

@InputType()
export class GarageOrderByRelationAggregateInput {
  @Field(() => Prisma.SortOrder)
  _count?: Prisma.SortOrder
}
