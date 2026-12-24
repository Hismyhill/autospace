import { OmitType } from '@nestjs/swagger'
import { VerificationEntity } from '../entity/verification.entity.js'

export class CreateVerification extends OmitType(VerificationEntity, [
  'createdAt',
  'updatedAt',
]) {}
