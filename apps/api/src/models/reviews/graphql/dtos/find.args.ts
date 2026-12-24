import { ArgsType, Field, registerEnumType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { ReviewOrderByWithRelationInput } from './order-by.args.js'
import { ReviewWhereInput, ReviewWhereUniqueInput } from './where.args.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

registerEnumType(Prisma.ReviewScalarFieldEnum, {
  name: 'ReviewScalarFieldEnum',
})

@ArgsType()
class FindManyReviewArgsStrict implements RestrictProperties<
  FindManyReviewArgsStrict,
  Omit<Prisma.ReviewFindManyArgs, 'include' | 'select' | 'omit'>
> {
  where: ReviewWhereInput
  orderBy: ReviewOrderByWithRelationInput[]
  cursor: ReviewWhereUniqueInput
  take: number
  skip: number
  @Field(() => [Prisma.ReviewScalarFieldEnum])
  distinct: Prisma.ReviewScalarFieldEnum[]
}

@ArgsType()
export class FindManyReviewArgs extends PartialType(FindManyReviewArgsStrict) {}

@ArgsType()
export class FindUniqueReviewArgs {
  where: ReviewWhereUniqueInput
}
