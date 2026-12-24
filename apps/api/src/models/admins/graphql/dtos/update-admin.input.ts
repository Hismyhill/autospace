import { InputType, PartialType } from '@nestjs/graphql'
import { CreateAdminInput } from './create-admin.input.js'

@InputType()
export class UpdateAdminInput extends PartialType(CreateAdminInput) {
  uid: string
}
