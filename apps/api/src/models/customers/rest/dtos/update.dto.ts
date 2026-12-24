import { PartialType } from '@nestjs/swagger'
import { CreateCustomer } from './create.dto.js'
import { Customer } from 'src/generated/prisma/client.js'

export class UpdateCustomer extends PartialType(CreateCustomer) {
  uid: Customer['uid']
}
