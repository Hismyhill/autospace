import { PartialType } from '@nestjs/swagger'
import { CreateSlot } from './create.dto.js'
import { Slot } from 'src/generated/prisma/client.js'

export class UpdateSlot extends PartialType(CreateSlot) {
  id: Slot['id']
}
