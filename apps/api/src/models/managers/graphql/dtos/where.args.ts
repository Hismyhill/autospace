import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { IsOptional } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import {
  IntNullableFilter,
  StringFilter,
  StringNullableFilter,
} from 'src/generated/prisma/commonInputTypes.js'
import { BookingTimeLineListRelationFilter } from 'src/models/booking-timelines/graphql/dtos/where.args.js'
import { UserRelationFilter } from 'src/models/users/graphql/dtos/where.args.js'
import { CompanyNullableScalarRelationFilter } from 'src/generated/prisma/models.js'

@InputType()
export class ManagerWhereUniqueInput {
  @Field(() => String)
  uid: string
}

@InputType()
export class ManagerWhereInputStrict implements RestrictProperties<
  ManagerWhereInputStrict,
  Prisma.ManagerWhereInput
> {
  uid: StringFilter
  createdAt: Prisma.DateTimeFilter<'Manager'>
  updatedAt: Prisma.DateTimeFilter<'Manager'>
  User: UserRelationFilter
  BookingTimeLine: BookingTimeLineListRelationFilter

  @IsOptional()
  displayName: string | StringNullableFilter<'Manager'>
  companyId: number | IntNullableFilter<'Manager'>
  Company: CompanyNullableScalarRelationFilter

  // Todo: Add the below field decorator only to the $Enums types.
  // @Field(() => $Enums.x)

  AND: ManagerWhereInputStrict[]
  OR: ManagerWhereInputStrict[]
  NOT: ManagerWhereInputStrict[]
}

@InputType()
export class ManagerWhereInput extends PartialType(ManagerWhereInputStrict) {}

@InputType()
export class ManagerListRelationFilter {
  every?: ManagerWhereInput
  some?: ManagerWhereInput
  none?: ManagerWhereInput
}

@InputType()
export class ManagerRelationFilter {
  is?: ManagerWhereInput
  isNot?: ManagerWhereInput
}
