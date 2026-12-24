import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import {
  DateTimeFilter,
  FloatFilter,
  IntFilter,
  StringFilter,
} from 'src/generated/prisma/commonInputTypes.js'
import { GarageScalarRelationFilter } from 'src/generated/prisma/models.js'

@InputType()
export class AddressWhereUniqueInput {
  id: number
}

@InputType()
export class AddressWhereInputStrict implements RestrictProperties<
  AddressWhereInputStrict,
  Prisma.AddressWhereInput
> {
  id: IntFilter<'Address'>
  address: StringFilter<'Address'>
  lat: FloatFilter<'Address'>
  lng: FloatFilter<'Address'>
  garageId: IntFilter<'Address'>
  createdAt: DateTimeFilter<'Address'>
  updatedAt: DateTimeFilter<'Address'>
  Garage: GarageScalarRelationFilter

  // Todo: Add the below field decorator only to the $Enums types.
  // @Field(() => $Enums.x)

  AND: AddressWhereInputStrict[]
  OR: AddressWhereInputStrict[]
  NOT: AddressWhereInputStrict[]
}

@InputType()
export class AddressWhereInput extends PartialType(AddressWhereInputStrict) {}

@InputType()
export class AddressListRelationFilter {
  every?: AddressWhereInput
  some?: AddressWhereInput
  none?: AddressWhereInput
}

@InputType()
export class AddressRelationFilter {
  is?: AddressWhereInput
  isNot?: AddressWhereInput
}
