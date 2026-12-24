import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import {
  DateTimeFilter,
  IntNullableFilter,
  StringFilter,
  StringNullableFilter,
} from 'src/generated/prisma/commonInputTypes.js'
import {
  BookingTimeLineListRelationFilter,
  CompanyNullableScalarRelationFilter,
  ValetAssignmentListRelationFilter,
} from 'src/generated/prisma/models.js'
import { UserRelationFilter } from 'src/models/users/graphql/dtos/where.args.js'

@InputType()
export class ValetWhereUniqueInput {
  @Field(() => String)
  uid: string
}

@InputType()
export class ValetWhereInputStrict implements RestrictProperties<
  ValetWhereInputStrict,
  Prisma.ValetWhereInput
> {
  // @Field(() => StringFilter)
  uid: StringFilter<'Valet'>
  createdAt: DateTimeFilter<'Valet'>
  updatedAt: DateTimeFilter<'Valet'>
  displayName: StringFilter<'Valet'>
  User: UserRelationFilter
  licenseID: StringFilter<'Valet'>
  companyId: IntNullableFilter<'Valet'>
  image: StringFilter<'Valet'>
  BookingTimeLine: BookingTimeLineListRelationFilter
  PickUpAssignments: ValetAssignmentListRelationFilter
  ReturnAssignments: ValetAssignmentListRelationFilter
  Company: CompanyNullableScalarRelationFilter
  // Todo: Add the below field decorator only to the $Enums types.
  // @Field(() => $Enums.x)

  AND: ValetWhereInputStrict[]
  OR: ValetWhereInputStrict[]
  NOT: ValetWhereInputStrict[]
}

@InputType()
export class ValetWhereInput extends PartialType(ValetWhereInputStrict) {}

@InputType()
export class ValetListRelationFilter {
  every?: ValetWhereInput
  some?: ValetWhereInput
  none?: ValetWhereInput
}

@InputType()
export class ValetRelationFilter {
  is?: ValetWhereInput
  isNot?: ValetWhereInput
}
