import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import {
  DateTimeFilter,
  ReviewListRelationFilter,
  StringNullableFilter,
} from 'src/generated/prisma/models.js'
import { BookingListRelationFilter } from 'src/models/bookings/graphql/dtos/where.args.js'
import { UserRelationFilter } from 'src/models/users/graphql/dtos/where.args.js'

@InputType()
export class CustomerWhereUniqueInput {
  @Field(() => String)
  uid: string
}

@InputType()
export class CustomerWhereInputStrict implements RestrictProperties<
  CustomerWhereInputStrict,
  Prisma.CustomerWhereInput
> {
  uid: string
  createdAt: DateTimeFilter<'Customer'>
  updatedAt: DateTimeFilter<'Customer'>
  displayName: StringNullableFilter<'Customer'>
  User: UserRelationFilter
  Bookings: BookingListRelationFilter
  Reviews: ReviewListRelationFilter

  AND: CustomerWhereInputStrict[]
  OR: CustomerWhereInputStrict[]
  NOT: CustomerWhereInputStrict[]
}

@InputType()
export class CustomerWhereInput extends PartialType(CustomerWhereInputStrict) {}

@InputType()
export class CustomerListRelationFilter {
  every?: CustomerWhereInput
  some?: CustomerWhereInput
  none?: CustomerWhereInput
}

@InputType()
export class CustomerRelationFilter {
  is?: CustomerWhereInput
  isNot?: CustomerWhereInput
}
