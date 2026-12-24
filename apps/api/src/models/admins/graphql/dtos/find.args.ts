import { ArgsType, Field, registerEnumType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { AdminWhereInput, AdminWhereUniqueInput } from './where.args.js'
import { AdminOrderByWithRelationInput } from './order-by.args.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
// import { AdminOrderByWithRelationInput } from './order-by.args.js'
// import { AdminWhereInput, AdminWhereUniqueInput } from './where.args.js'
// import { RestrictProperties } from 'src/common/dtos/common.input.js'

registerEnumType(Prisma.AdminScalarFieldEnum, {
  name: 'AdminScalarFieldEnum',
})

@ArgsType()
class FindManyAdminArgsStrict implements RestrictProperties<
  FindManyAdminArgsStrict,
  Omit<Prisma.AdminFindManyArgs, 'include' | 'select' | 'omit'>
> {
  where: AdminWhereInput
  orderBy: AdminOrderByWithRelationInput[]
  cursor: AdminWhereUniqueInput
  take: number
  skip: number
  @Field(() => [Prisma.AdminScalarFieldEnum])
  distinct: Prisma.AdminScalarFieldEnum[]
}

@ArgsType()
export class FindManyAdminArgs extends PartialType(FindManyAdminArgsStrict) {}

@ArgsType()
export class FindUniqueAdminArgs {
  where: AdminWhereUniqueInput
}
