import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from '../../../../generated/prisma/client.js'
import {
  DateTimeFilter,
  RestrictProperties,
  StringFilter,
} from '../../../../common/dtos/common.input.js'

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

  @Field(() => StringFilter, { nullable: true })
  uid: StringFilter

  @Field(() => DateTimeFilter, { nullable: true })
  createdAt: DateTimeFilter

  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt: DateTimeFilter

  @Field(() => StringFilter, { nullable: true })
  name: StringFilter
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
