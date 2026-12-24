import { ArgsType, Field, registerEnumType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { BookingTimeLineOrderByWithRelationInput } from './order-by.args.js'
import {
  BookingTimeLineWhereInput,
  BookingTimeLineWhereUniqueInput,
} from './where.args.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

registerEnumType(Prisma.BookingTimeLineScalarFieldEnum, {
  name: 'BookingTimeLineScalarFieldEnum',
})

@ArgsType()
class FindManyBookingTimeLineArgsStrict implements RestrictProperties<
  FindManyBookingTimeLineArgsStrict,
  Omit<Prisma.BookingTimeLineFindManyArgs, 'include' | 'select' | 'omit'>
> {
  where: BookingTimeLineWhereInput
  orderBy: BookingTimeLineOrderByWithRelationInput[]
  cursor: BookingTimeLineWhereUniqueInput
  take: number
  skip: number
  @Field(() => [Prisma.BookingTimeLineScalarFieldEnum])
  distinct: Prisma.BookingTimeLineScalarFieldEnum[]
}

@ArgsType()
export class FindManyBookingTimeLineArgs extends PartialType(
  FindManyBookingTimeLineArgsStrict,
) {}

@ArgsType()
export class FindUniqueBookingTimeLineArgs {
  where: BookingTimeLineWhereUniqueInput
}
