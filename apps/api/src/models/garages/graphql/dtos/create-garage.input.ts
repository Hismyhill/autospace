import { InputType, PickType } from '@nestjs/graphql'
import { Garage } from '../entity/garage.entity.js'

@InputType()
export class CreateGarageInput extends PickType(
  Garage,
  ['companyId', 'description', 'displayName', 'images'],
  InputType,
) {}
