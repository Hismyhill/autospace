import { Field, InputType, PartialType } from '@nestjs/graphql'
import {
  DateTimeFilter,
  RestrictProperties,
  StringFilter,
} from 'src/common/dtos/common.input.js'
import { Prisma } from 'src/generated/prisma/client.js'
import { VerificationListRelationFilter } from 'src/models/verifications/graphql/dtos/where.args.js'
import { UserRelationFilter } from 'src/models/users/graphql/dtos/where.args.js'

@InputType()
export class AdminWhereUniqueInput {
  @Field(() => String)
  uid: string
}

@InputType()
export class AdminWhereInputStrict implements RestrictProperties<
  AdminWhereInputStrict,
  Prisma.AdminWhereInput
> {
  uid: Prisma.StringFilter<'Admin'>
  createdAt: DateTimeFilter
  updatedAt: DateTimeFilter
  User: UserRelationFilter
  Verifications: VerificationListRelationFilter

  AND: AdminWhereInputStrict[]
  OR: AdminWhereInputStrict[]
  NOT: AdminWhereInputStrict[]
}

@InputType()
export class AdminWhereInput extends PartialType(AdminWhereInputStrict) {}

@InputType()
export class AdminListRelationFilter {
  every?: AdminWhereInput
  some?: AdminWhereInput
  none?: AdminWhereInput
}

@InputType()
export class AdminRelationFilter {
  is?: AdminWhereInput
  isNot?: AdminWhereInput
}
