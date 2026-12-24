import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import { BookingOrderByRelationAggregateInput } from 'src/models/bookings/graphql/dtos/order-by.args.js'
import { ReviewOrderByRelationAggregateInput } from 'src/models/reviews/graphql/dtos/order-by.args.js'
import { UserOrderByWithRelationInput } from 'src/models/users/graphql/dtos/order-by.args.js'

@InputType()
export class CustomerOrderByWithRelationInputStrict implements RestrictProperties<
  CustomerOrderByWithRelationInputStrict,
  Prisma.CustomerOrderByWithRelationInput
> {
  @Field(() => Prisma.SortOrder, { nullable: true })
  uid: Prisma.SortOrder

  @Field(() => Prisma.SortOrder, { nullable: true })
  createdAt: Prisma.SortOrder

  @Field(() => Prisma.SortOrder, { nullable: true })
  updatedAt: Prisma.SortOrder

  @Field(() => Prisma.SortOrder, { nullable: true })
  displayName: Prisma.SortOrder

  Bookings: BookingOrderByRelationAggregateInput

  Reviews: ReviewOrderByRelationAggregateInput

  User: UserOrderByWithRelationInput

  // Todo: Add below field decorator to the SortOrder properties.
  // @Field(() => Prisma.SortOrder)
}

@InputType()
export class CustomerOrderByWithRelationInput extends PartialType(
  CustomerOrderByWithRelationInputStrict,
) {}

@InputType()
export class CustomerOrderByRelationAggregateInput {
  @Field(() => Prisma.SortOrder)
  _count?: Prisma.SortOrder
}
