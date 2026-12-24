import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import { GarageOrderByWithRelationInput } from 'src/models/garages/graphql/dtos/order-by.args.js'

@InputType()
export class AddressOrderByWithRelationInputStrict implements RestrictProperties<
  AddressOrderByWithRelationInputStrict,
  Prisma.AddressOrderByWithRelationInput
> {
  @Field(() => Prisma.SortOrder)
  id: Prisma.SortOrder

  @Field(() => Prisma.SortOrder)
  createdAt: Prisma.SortOrder

  @Field(() => Prisma.SortOrder)
  updatedAt: Prisma.SortOrder

  @Field(() => Prisma.SortOrder)
  address: Prisma.SortOrder

  @Field(() => Prisma.SortOrder)
  lat: Prisma.SortOrder

  @Field(() => Prisma.SortOrder)
  lng: Prisma.SortOrder

  @Field(() => Prisma.SortOrder)
  garageId: Prisma.SortOrder

  @Field(() => Prisma.SortOrder)
  Garage: GarageOrderByWithRelationInput
}

@InputType()
export class AddressOrderByWithRelationInput extends PartialType(
  AddressOrderByWithRelationInputStrict,
) {}

@InputType()
export class AddressOrderByRelationAggregateInput {
  @Field(() => Prisma.SortOrder)
  _count?: Prisma.SortOrder
}
