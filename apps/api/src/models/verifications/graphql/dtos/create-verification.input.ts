import { InputType, PickType } from '@nestjs/graphql'
import { Verification } from '../entity/verification.entity.js'

@InputType()
export class CreateVerificationInput extends PickType(
  Verification,
  ['adminId', 'garageId', 'verified'],
  InputType,
) {}
