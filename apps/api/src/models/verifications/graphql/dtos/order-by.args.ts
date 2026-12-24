import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@InputType()
export class VerificationOrderByWithRelationInputStrict implements RestrictProperties<
  VerificationOrderByWithRelationInputStrict,
  Prisma.VerificationOrderByWithRelationInput
> {
  @Field(() => Prisma.SortOrder)
  garageId: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  adminId: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  verified: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  createdAt: Prisma.SortOrder
  @Field(() => Prisma.SortOrder)
  updatedAt: Prisma.SortOrder
  // @Field(() => Prisma.SortOrder)
  Admin: Prisma.AdminOrderByWithRelationInput
  Garage: Prisma.GarageOrderByWithRelationInput
  // Todo: Add below field decorator to the SortOrder properties.
  // @Field(() => Prisma.SortOrder)
}

@InputType()
export class VerificationOrderByWithRelationInput extends PartialType(
  VerificationOrderByWithRelationInputStrict,
) {}

@InputType()
export class VerificationOrderByRelationAggregateInput {
  @Field(() => Prisma.SortOrder)
  _count?: Prisma.SortOrder
}
