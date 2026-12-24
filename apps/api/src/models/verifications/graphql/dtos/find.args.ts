import { ArgsType, Field, registerEnumType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { VerificationOrderByWithRelationInput } from './order-by.args.js'
import {
  VerificationWhereInput,
  VerificationWhereUniqueInput,
} from './where.args.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

registerEnumType(Prisma.VerificationScalarFieldEnum, {
  name: 'VerificationScalarFieldEnum',
})

@ArgsType()
class FindManyVerificationArgsStrict implements RestrictProperties<
  FindManyVerificationArgsStrict,
  Omit<Prisma.VerificationFindManyArgs, 'include' | 'select' | 'omit'>
> {
  where: VerificationWhereInput
  orderBy: VerificationOrderByWithRelationInput[]
  cursor: VerificationWhereUniqueInput
  take: number
  skip: number
  @Field(() => [Prisma.VerificationScalarFieldEnum])
  distinct: Prisma.VerificationScalarFieldEnum[]
}

@ArgsType()
export class FindManyVerificationArgs extends PartialType(
  FindManyVerificationArgsStrict,
) {}

@ArgsType()
export class FindUniqueVerificationArgs {
  where: VerificationWhereUniqueInput
}
