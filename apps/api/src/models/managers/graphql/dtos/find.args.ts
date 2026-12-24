import { ArgsType, Field, registerEnumType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { ManagerOrderByWithRelationInput } from './order-by.args.js'
import { ManagerWhereInput, ManagerWhereUniqueInput } from './where.args.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

registerEnumType(Prisma.ManagerScalarFieldEnum, {
  name: 'ManagerScalarFieldEnum',
})

@ArgsType()
class FindManyManagerArgsStrict implements RestrictProperties<
  FindManyManagerArgsStrict,
  Omit<Prisma.ManagerFindManyArgs, 'include' | 'select' | 'omit'>
> {
  where: ManagerWhereInput
  orderBy: ManagerOrderByWithRelationInput[]
  cursor: ManagerWhereUniqueInput
  take: number
  skip: number
  @Field(() => [Prisma.ManagerScalarFieldEnum])
  distinct: Prisma.ManagerScalarFieldEnum[]
}

@ArgsType()
export class FindManyManagerArgs extends PartialType(
  FindManyManagerArgsStrict,
) {}

@ArgsType()
export class FindUniqueManagerArgs {
  where: ManagerWhereUniqueInput
}
