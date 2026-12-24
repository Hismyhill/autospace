import { ObjectType } from '@nestjs/graphql'
import { Address as AddressType } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@ObjectType()
export class Address implements RestrictProperties<Address, AddressType> {
  address: string
  id: number
  lat: number
  lng: number
  garageId: number
  createdAt: Date
  updatedAt: Date
  // Todo Add below to make optional fields optional.
  // @Field({ nullable: true })
}
