import { Field, InputType, PartialType } from '@nestjs/graphql'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
// import { Prisma } from 'src/generated/prisma/client.js'
import { Prisma } from 'src/generated/prisma/client.js'

@InputType()
export class UserOrderByWithRelationInputStrict implements RestrictProperties<
  UserOrderByWithRelationInputStrict,
  Omit<
    Prisma.UserOrderByWithRelationInput,
    | 'credentials'
    | 'authProvider'
    | 'admin'
    | 'image'
    | 'Manager'
    | 'Customer'
    | 'Valet'
  >
> {
  @Field(() => Prisma.SortOrder)
  uid: Prisma.SortOrder

  @Field(() => Prisma.SortOrder)
  createdAt: Prisma.SortOrder

  @Field(() => Prisma.SortOrder)
  updatedAt: Prisma.SortOrder

  @Field(() => Prisma.SortOrder)
  name: Prisma.SortOrder
}

// Nested relation ordering is excluded to avoid cyclic GraphQL input types.
@InputType()
export class UserOrderByWithRelationInput extends PartialType(
  UserOrderByWithRelationInputStrict,
) {}

@InputType()
export class UserOrderByRelationAggregateInput {
  @Field(() => Prisma.SortOrder)
  _count?: Prisma.SortOrder
}
