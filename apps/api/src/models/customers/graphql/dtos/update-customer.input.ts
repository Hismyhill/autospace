import { CreateCustomerInput } from './create-customer.input.js'
import { InputType, PartialType } from '@nestjs/graphql'
import { Customer } from 'src/generated/prisma/client.js'

@InputType()
export class UpdateCustomerInput extends PartialType(CreateCustomerInput) {
  uid: Customer['uid']
}
