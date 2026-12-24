import { CreateGarageInput } from './create-garage.input.js'
import { InputType, PartialType } from '@nestjs/graphql'
import { Garage } from 'src/generated/prisma/client.js'

@InputType()
export class UpdateGarageInput extends PartialType(CreateGarageInput) {
  id: Garage['id']
}
