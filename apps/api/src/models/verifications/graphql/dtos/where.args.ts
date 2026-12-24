import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import {
  BoolFilter,
  DateTimeFilter,
  IntFilter,
  StringFilter,
} from 'src/generated/prisma/commonInputTypes.js'
import {
  AdminScalarRelationFilter,
  GarageScalarRelationFilter,
} from 'src/generated/prisma/models.js'

@InputType()
export class VerificationWhereUniqueInput {
  garageId: number
}

@InputType()
export class VerificationWhereInputStrict implements RestrictProperties<
  VerificationWhereInputStrict,
  Prisma.VerificationWhereInput
> {
  verified: BoolFilter<'Verification'>
  adminId: StringFilter<'Verification'>
  garageId: IntFilter<'Verification'>
  createdAt: DateTimeFilter<'Verification'>
  updatedAt: DateTimeFilter<'Verification'>
  Admin: AdminScalarRelationFilter
  Garage: GarageScalarRelationFilter

  // Todo: Add the below field decorator only to the $Enums types.
  // @Field(() => $Enums.x)

  AND: VerificationWhereInputStrict[]
  OR: VerificationWhereInputStrict[]
  NOT: VerificationWhereInputStrict[]
}

@InputType()
export class VerificationWhereInput extends PartialType(
  VerificationWhereInputStrict,
) {}

@InputType()
export class VerificationListRelationFilter {
  every?: VerificationWhereInput
  some?: VerificationWhereInput
  none?: VerificationWhereInput
}

@InputType()
export class VerificationRelationFilter {
  is?: VerificationWhereInput
  isNot?: VerificationWhereInput
}
