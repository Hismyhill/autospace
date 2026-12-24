import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import {
  DateTimeFilter,
  IntFilter,
  StringNullableFilter,
} from 'src/generated/prisma/commonInputTypes.js'
import {
  GarageListRelationFilter,
  ManagerListRelationFilter,
  ValetListRelationFilter,
} from 'src/generated/prisma/models.js'

@InputType()
export class CompanyWhereUniqueInput {
  id: number
}

@InputType()
export class CompanyWhereInputStrict implements RestrictProperties<
  CompanyWhereInputStrict,
  Prisma.CompanyWhereInput
> {
  id: IntFilter<'Company'>
  displayName: StringNullableFilter<'Company'>
  description: StringNullableFilter<'Company'>
  createdAt: DateTimeFilter<'Company'>
  updatedAt: DateTimeFilter<'Company'>
  Garages: GarageListRelationFilter
  Managers: ManagerListRelationFilter
  Valets: ValetListRelationFilter
  // Todo: Add the below field decorator only to the $Enums types.
  // @Field(() => $Enums.x)

  AND: CompanyWhereInputStrict[]
  OR: CompanyWhereInputStrict[]
  NOT: CompanyWhereInputStrict[]
}

@InputType()
export class CompanyWhereInput extends PartialType(CompanyWhereInputStrict) {}

@InputType()
export class CompanyListRelationFilter {
  every?: CompanyWhereInput
  some?: CompanyWhereInput
  none?: CompanyWhereInput
}

@InputType()
export class CompanyRelationFilter {
  is?: CompanyWhereInput
  isNot?: CompanyWhereInput
}
