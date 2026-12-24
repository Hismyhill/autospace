import { Field, HideField, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import {
  DateTimeFilter,
  RestrictProperties,
  StringFilter,
} from 'src/common/dtos/common.input.js'
import type {
  CustomerNullableScalarRelationFilter,
  ManagerNullableScalarRelationFilter,
  ValetNullableScalarRelationFilter,
} from 'src/generated/prisma/models.js'

@InputType()
export class UserWhereUniqueInput {
  @Field(() => String)
  uid: string
}

@InputType()
export class UserWhereInputStrict implements RestrictProperties<
  UserWhereInputStrict,
  Omit<
    Prisma.UserWhereInput,
    'credentials' | 'authProvider' | 'admin' | 'image'
  >
> {
  @Field(() => [UserWhereInputStrict], { nullable: true })
  AND: UserWhereInputStrict[]

  @Field(() => [UserWhereInputStrict], { nullable: true })
  OR: UserWhereInputStrict[]

  @Field(() => [UserWhereInputStrict], { nullable: true })
  NOT: UserWhereInputStrict[]

  @Field(() => StringFilter)
  uid: StringFilter

  @Field(() => DateTimeFilter)
  createdAt: DateTimeFilter

  @Field(() => DateTimeFilter)
  updatedAt: DateTimeFilter

  @Field(() => StringFilter, { nullable: true })
  name: StringFilter

  @HideField()
  Manager: ManagerNullableScalarRelationFilter
  @HideField()
  Customer: CustomerNullableScalarRelationFilter
  @HideField()
  Valet: ValetNullableScalarRelationFilter
}

@InputType()
export class UserWhereInput extends PartialType(UserWhereInputStrict) {}

@InputType()
export class UserListRelationFilter {
  every?: UserWhereInput
  some?: UserWhereInput
  none?: UserWhereInput
}

@InputType()
export class UserRelationFilter {
  is?: UserWhereInput
  isNot?: UserWhereInput
}
