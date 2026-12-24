import { CreateVerificationInput } from './create-verification.input.js'
import { InputType, PartialType } from '@nestjs/graphql'
import { Verification } from 'src/generated/prisma/client.js'

@InputType()
export class UpdateVerificationInput extends PartialType(
  CreateVerificationInput,
) {
  garageId: Verification['garageId']
}
