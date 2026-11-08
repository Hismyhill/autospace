import { CreateUserInput } from './create-user.input.js'
import { InputType, PartialType } from '@nestjs/graphql'
import type { User as PrismaUser } from '../../../../../generated/prisma/client.js'

@InputType()
export class UpdateUserInput extends PartialType(CreateUserInput) {
  uid: PrismaUser['uid']
}
