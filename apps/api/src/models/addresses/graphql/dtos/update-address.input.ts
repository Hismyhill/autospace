import { CreateAddressInput } from './create-address.input.js'
import { InputType, PartialType } from '@nestjs/graphql'
import { Address } from 'src/generated/prisma/client.js'

@InputType()
export class UpdateAddressInput extends PartialType(CreateAddressInput) {
  id: Address['id']
}
