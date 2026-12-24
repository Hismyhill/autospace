import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import { UserOrderByWithRelationInput } from 'src/models/users/graphql/dtos/order-by.args.js'
import { VerificationOrderByRelationAggregateInput } from 'src/models/verifications/graphql/dtos/order-by.args.js'

@InputType()
export class AdminOrderByWithRelationInputStrict implements RestrictProperties<
  AdminOrderByWithRelationInputStrict,
  Prisma.AdminOrderByWithRelationInput
> {
  @Field(() => Prisma.SortOrder, { nullable: true })
  uid: Prisma.SortOrder

  @Field(() => Prisma.SortOrder, { nullable: true })
  createdAt: Prisma.SortOrder

  @Field(() => Prisma.SortOrder, { nullable: true })
  updatedAt: Prisma.SortOrder

  User: UserOrderByWithRelationInput

  Verifications: VerificationOrderByRelationAggregateInput
}

@InputType()
export class AdminOrderByWithRelationInput extends PartialType(
  AdminOrderByWithRelationInputStrict,
) {}

@InputType()
export class AdminOrderByRelationAggregateInput {
  @Field(() => Prisma.SortOrder)
  _count?: Prisma.SortOrder
}
