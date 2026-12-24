import { Verification } from 'src/generated/prisma/client.js'
import { IsDate, IsString, IsInt } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

export class VerificationEntity implements RestrictProperties<
  VerificationEntity,
  Verification
> {
  verified: boolean
  adminId: string
  garageId: number
  createdAt: Date
  updatedAt: Date
}
