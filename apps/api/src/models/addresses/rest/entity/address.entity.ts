import { Address } from 'src/generated/prisma/client.js'
import { IsDate, IsString, IsInt } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

export class AddressEntity implements RestrictProperties<
  AddressEntity,
  Address
> {
  createdAt: Date
  updatedAt: Date
  address: string
  id: number
  lat: number
  lng: number
  garageId: number
}
