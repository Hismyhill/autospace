import { Field, ObjectType } from '@nestjs/graphql'
import { Garage as GarageType } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@ObjectType()
export class Garage implements RestrictProperties<Garage, GarageType> {
  @Field({ nullable: true })
  description: string
  id: number
  @Field({ nullable: true })
  displayName: string
  createdAt: Date
  updatedAt: Date
  images: string[]
  companyId: number
  // Todo Add below to make optional fields optional.
  // @Field({ nullable: true })
}
