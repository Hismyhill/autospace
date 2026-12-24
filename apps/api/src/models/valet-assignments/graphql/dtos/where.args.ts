import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import {
  DateTimeFilter,
  FloatNullableFilter,
  IntFilter,
  StringNullableFilter,
} from 'src/generated/prisma/commonInputTypes.js'
import {
  BookingScalarRelationFilter,
  ValetNullableScalarRelationFilter,
} from 'src/generated/prisma/models.js'

@InputType()
export class ValetAssignmentWhereUniqueInput {
  bookingId: number
}

@InputType()
export class ValetAssignmentWhereInputStrict implements RestrictProperties<
  ValetAssignmentWhereInputStrict,
  Prisma.ValetAssignmentWhereInput
> {
  bookingId: IntFilter<'ValetAssignment'>
  pickupLat: FloatNullableFilter<'ValetAssignment'>
  returnLat: FloatNullableFilter<'ValetAssignment'>
  pickupLng: FloatNullableFilter<'ValetAssignment'>
  returnLng: FloatNullableFilter<'ValetAssignment'>
  pickupValetId: StringNullableFilter<'ValetAssignment'>
  returnValetId: StringNullableFilter<'ValetAssignment'>
  createdAt: DateTimeFilter<'ValetAssignment'>
  updatedAt: DateTimeFilter<'ValetAssignment'>
  PickupValet: ValetNullableScalarRelationFilter
  ReturnValet: ValetNullableScalarRelationFilter
  Booking: BookingScalarRelationFilter

  // Todo: Add the below field decorator only to the $Enums types.
  // @Field(() => $Enums.x)

  AND: ValetAssignmentWhereInputStrict[]
  OR: ValetAssignmentWhereInputStrict[]
  NOT: ValetAssignmentWhereInputStrict[]
}

@InputType()
export class ValetAssignmentWhereInput extends PartialType(
  ValetAssignmentWhereInputStrict,
) {}

@InputType()
export class ValetAssignmentListRelationFilter {
  every?: ValetAssignmentWhereInput
  some?: ValetAssignmentWhereInput
  none?: ValetAssignmentWhereInput
}

@InputType()
export class ValetAssignmentRelationFilter {
  is?: ValetAssignmentWhereInput
  isNot?: ValetAssignmentWhereInput
}
