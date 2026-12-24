import { PartialType } from '@nestjs/swagger'
import { CreateGarage } from './create.dto.js'
import { Garage } from 'src/generated/prisma/client.js'

export class UpdateGarage extends PartialType(CreateGarage) {
  id: Garage['id']
}
