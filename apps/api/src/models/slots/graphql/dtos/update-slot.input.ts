import { CreateSlotInput } from './create-slot.input.js'
import { InputType, PartialType } from '@nestjs/graphql'
import { Slot } from 'src/generated/prisma/client.js'

@InputType()
export class UpdateSlotInput extends PartialType(CreateSlotInput) {
  id: Slot['id']
}
