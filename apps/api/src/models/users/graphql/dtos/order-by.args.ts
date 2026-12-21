import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from '../../../../../generated/prisma/client.js'
import { RestrictProperties } from '../../../../common/dtos/common.input.js'

@InputType()
export class UserOrderByWithRelationInputStrict implements RestrictProperties<
  UserOrderByWithRelationInputStrict,
  Omit<
    Prisma.UserOrderByWithRelationInput,
    'credentials' | 'authProvider' | 'admin' | 'image'
  >
> {
  @Field(() => Prisma.SortOrder, { nullable: true })
  uid: Prisma.SortOrder

  @Field(() => Prisma.SortOrder, { nullable: true })
  createdAt: Prisma.SortOrder

  @Field(() => Prisma.SortOrder, { nullable: true })
  updatedAt: Prisma.SortOrder

  @Field(() => Prisma.SortOrder, { nullable: true })
  name: Prisma.SortOrder
}

@InputType()
export class UserOrderByWithRelationInput extends PartialType(
  UserOrderByWithRelationInputStrict,
) {}

@InputType()
export class UserOrderByRelationAggregateInput {
  @Field(() => Prisma.SortOrder)
  _count?: Prisma.SortOrder
}
