import { Field, InputType, PartialType } from '@nestjs/graphql'
import { Prisma } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import { UserOrderByWithRelationInput } from 'src/models/users/graphql/dtos/order-by.args.js'

@InputType()
export class ValetOrderByWithRelationInputStrict implements RestrictProperties<
  ValetOrderByWithRelationInputStrict,
  Prisma.ValetOrderByWithRelationInput
> {
  @Field(() => Prisma.SortOrder, { nullable: true })
  uid: Prisma.SortOrder

  @Field(() => Prisma.SortOrder, { nullable: true })
  createdAt: Prisma.SortOrder

  @Field(() => Prisma.SortOrder, { nullable: true })
  updatedAt: Prisma.SortOrder

  User: UserOrderByWithRelationInput

  displayName: Prisma.SortOrder | Prisma.SortOrderInput

  image: any

  companyId: Prisma.SortOrder | Prisma.SortOrderInput

  Company: Prisma.CompanyOrderByWithRelationInput

  licenseID: Prisma.SortOrder

  ReturnAssignments: Prisma.ValetAssignmentOrderByRelationAggregateInput

  PickUpAssignments: Prisma.ValetAssignmentOrderByRelationAggregateInput

  BookingTimeLine: Prisma.BookingTimeLineOrderByRelationAggregateInput

  // Todo: Add below field decorator to the SortOrder properties.
  // @Field(() => Prisma.SortOrder)
}

@InputType()
export class ValetOrderByWithRelationInput extends PartialType(
  ValetOrderByWithRelationInputStrict,
) {}

@InputType()
export class ValetOrderByRelationAggregateInput {
  @Field(() => Prisma.SortOrder)
  _count?: Prisma.SortOrder
}
