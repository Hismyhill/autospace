import { Field, ObjectType } from '@nestjs/graphql'
import { Review as ReviewType } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@ObjectType()
export class Review implements RestrictProperties<Review, ReviewType> {
  id: number
  rating: number
  @Field({ nullable: true })
  comment: string
  customerId: string
  garageId: number
  createdAt: Date
  updatedAt: Date
  // Todo Add below to make optional fields optional.
  // @Field({ nullable: true })
}
