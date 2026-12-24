import { CreateManagerInput } from './create-manager.input.js'
import { InputType, PartialType } from '@nestjs/graphql'
import { Manager } from 'src/generated/prisma/client.js'

@InputType()
export class UpdateManagerInput extends PartialType(CreateManagerInput) {
  uid: Manager['uid']
}
