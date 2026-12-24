import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import {
  CustomerNullableScalarRelationFilter,
  DateTimeFilter,
  GarageScalarRelationFilter,
  IntFilter,
  StringFilter,
  StringNullableFilter,
} from 'src/generated/prisma/models.js'

@InputType()
export class ReviewWhereUniqueInput {
  id: number
}

@InputType()
export class ReviewWhereInputStrict implements RestrictProperties<
  ReviewWhereInputStrict,
  Prisma.ReviewWhereInput
> {
  id: IntFilter<'Review'>
  rating: IntFilter<'Review'>
  comment: StringNullableFilter<'Review'>
  customerId: StringFilter<'Review'>
  garageId: IntFilter<'Review'>
  createdAt: DateTimeFilter<'Review'>
  updatedAt: DateTimeFilter<'Review'>
  Garage: GarageScalarRelationFilter
  Customer: CustomerNullableScalarRelationFilter

  // Todo: Add the below field decorator only to the $Enums types.
  // @Field(() => $Enums.x)

  AND: ReviewWhereInputStrict[]
  OR: ReviewWhereInputStrict[]
  NOT: ReviewWhereInputStrict[]
}

@InputType()
export class ReviewWhereInput extends PartialType(ReviewWhereInputStrict) {}

@InputType()
export class ReviewListRelationFilter {
  every?: ReviewWhereInput
  some?: ReviewWhereInput
  none?: ReviewWhereInput
}

@InputType()
export class ReviewRelationFilter {
  is?: ReviewWhereInput
  isNot?: ReviewWhereInput
}
