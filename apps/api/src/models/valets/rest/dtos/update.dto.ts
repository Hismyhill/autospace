import { PartialType } from '@nestjs/swagger'
import { CreateValet } from './create.dto.js'
import { Valet } from 'src/generated/prisma/client.js'

export class UpdateValet extends PartialType(CreateValet) {
  uid: Valet['uid']
}
