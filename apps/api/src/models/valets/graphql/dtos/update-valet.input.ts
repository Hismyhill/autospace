import { CreateValetInput } from './create-valet.input.js'
import { InputType, PartialType } from '@nestjs/graphql'
import { Valet } from 'src/generated/prisma/client.js'

@InputType()
export class UpdateValetInput extends PartialType(CreateValetInput) {
  uid: Valet['uid']
}
