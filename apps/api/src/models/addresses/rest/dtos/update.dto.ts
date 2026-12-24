import { PartialType } from '@nestjs/swagger'
import { CreateAddress } from './create.dto.js'
import { Address } from 'src/generated/prisma/client.js'

export class UpdateAddress extends PartialType(CreateAddress) {
  id: Address['id']
}
