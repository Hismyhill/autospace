import { ObjectType } from '@nestjs/graphql'
import { Verification as VerificationType } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@ObjectType()
export class Verification implements RestrictProperties<
  Verification,
  VerificationType
> {
  verified: boolean
  adminId: string
  garageId: number
  createdAt: Date
  updatedAt: Date
  // Todo Add below to make optional fields optional.
  // @Field({ nullable: true })
}
