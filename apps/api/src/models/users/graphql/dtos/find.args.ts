import { ArgsType, Field, registerEnumType, PartialType } from '@nestjs/graphql'
import { Prisma } from '../../../../../generated/prisma/client.js'
import { UserWhereInput, UserWhereUniqueInput } from './where.args.js'
import { UserOrderByWithRelationInput } from './order-by.args.js'
import { RestrictProperties } from '../../../../common/dtos/common.input.js'

registerEnumType(Prisma.UserScalarFieldEnum, {
  name: 'UserScalarFieldEnum',
})

@ArgsType()
class FindManyUserArgsStrict implements RestrictProperties<
  FindManyUserArgsStrict,
  Omit<Prisma.UserFindManyArgs, 'include' | 'select' | 'omit'>
> {
  @Field(() => UserWhereInput, { nullable: true })
  where: UserWhereInput

  @Field(() => [UserOrderByWithRelationInput], { nullable: true })
  orderBy: UserOrderByWithRelationInput[]

  @Field(() => UserWhereUniqueInput, { nullable: true })
  cursor: UserWhereUniqueInput

  @Field(() => Number, { nullable: true })
  take: number

  @Field(() => Number, { nullable: true })
  skip: number
  @Field(() => [Prisma.UserScalarFieldEnum])
  distinct: Prisma.UserScalarFieldEnum[]
}

@ArgsType()
export class FindManyUserArgs extends PartialType(FindManyUserArgsStrict) {}

@ArgsType()
export class FindUniqueUserArgs {
  @Field(() => UserWhereUniqueInput)
  where: UserWhereUniqueInput
}
