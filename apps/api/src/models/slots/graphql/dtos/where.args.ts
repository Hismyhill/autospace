import { Field, InputType, PartialType } from '@nestjs/graphql'
import { $Enums, Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import {
  DateTimeFilter,
  EnumSlotTypeFilter,
  FloatFilter,
  IntFilter,
  IntNullableFilter,
  StringFilter,
} from 'src/generated/prisma/commonInputTypes.js'
import { BookingListRelationFilter } from 'src/generated/prisma/models.js'

@InputType()
export class SlotWhereUniqueInput {
  id: number
}

@InputType()
export class SlotWhereInputStrict implements RestrictProperties<
  SlotWhereInputStrict,
  Prisma.SlotWhereInput
> {
  id: IntFilter<'Slot'>
  displayName: StringFilter<'Slot'>
  pricePerHour: FloatFilter<'Slot'>
  length: IntFilter<'Slot'>
  width: IntNullableFilter<'Slot'>
  height: IntNullableFilter<'Slot'>
  @Field(() => $Enums.SlotType)
  type: Prisma.EnumSlotTypeFilter<'Slot'>
  garageId: IntFilter<'Slot'>
  createdAt: DateTimeFilter<'Slot'>
  updatedAt: DateTimeFilter<'Slot'>
  Bookings: BookingListRelationFilter
  Garage: Prisma.GarageScalarRelationFilter

  // Todo: Add the below field decorator only to the $Enums types.
  // @Field(() => $Enums.x)

  AND: SlotWhereInputStrict[]
  OR: SlotWhereInputStrict[]
  NOT: SlotWhereInputStrict[]
}

@InputType()
export class SlotWhereInput extends PartialType(SlotWhereInputStrict) {}

@InputType()
export class SlotListRelationFilter {
  every?: SlotWhereInput
  some?: SlotWhereInput
  none?: SlotWhereInput
}

@InputType()
export class SlotRelationFilter {
  is?: SlotWhereInput
  isNot?: SlotWhereInput
}
