import { Customer } from 'src/generated/prisma/client.js'
import { IsDate, IsString, IsInt } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

export class CustomerEntity implements RestrictProperties<
  CustomerEntity,
  Customer
> {
  uid: string
  createdAt: Date
  updatedAt: Date
  displayName: string
}
