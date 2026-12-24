import { PartialType } from '@nestjs/swagger'
import { CreateVerification } from './create.dto.js'
import { Verification } from 'src/generated/prisma/client.js'

export class UpdateVerification extends PartialType(CreateVerification) {
  garageId: Verification['garageId']
}
