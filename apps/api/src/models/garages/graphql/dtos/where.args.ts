import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import {
  DateTimeFilter,
  IntFilter,
  StringNullableFilter,
} from 'src/generated/prisma/commonInputTypes.js'
import {
  AddressNullableScalarRelationFilter,
  ReviewListRelationFilter,
  SlotListRelationFilter,
  StringNullableListFilter,
  VerificationNullableScalarRelationFilter,
} from 'src/generated/prisma/models.js'

@InputType()
export class GarageWhereUniqueInput {
  id: number
}

@InputType()
export class GarageWhereInputStrict implements RestrictProperties<
  GarageWhereInputStrict,
  Prisma.GarageWhereInput
> {
  id: IntFilter<'Garage'>
  displayName: StringNullableFilter<'Garage'>
  images: StringNullableListFilter<'Garage'>
  companyId: IntFilter<'Garage'>
  description: StringNullableFilter<'Garage'>
  createdAt: DateTimeFilter<'Garage'>
  updatedAt: DateTimeFilter<'Garage'>
  Slots: SlotListRelationFilter
  Reviews: ReviewListRelationFilter
  Verification: VerificationNullableScalarRelationFilter
  Address: AddressNullableScalarRelationFilter
  Company: Prisma.CompanyScalarRelationFilter
  // Todo: Add the below field decorator only to the $Enums types.
  // @Field(() => $Enums.x)

  AND: GarageWhereInputStrict[]
  OR: GarageWhereInputStrict[]
  NOT: GarageWhereInputStrict[]
}

@InputType()
export class GarageWhereInput extends PartialType(GarageWhereInputStrict) {}

@InputType()
export class GarageListRelationFilter {
  every?: GarageWhereInput
  some?: GarageWhereInput
  none?: GarageWhereInput
}

@InputType()
export class GarageRelationFilter {
  is?: GarageWhereInput
  isNot?: GarageWhereInput
}
