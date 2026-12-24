import { InputType, PickType } from '@nestjs/graphql'
import { Valet } from '../entity/valet.entity.js'

@InputType()
export class CreateValetInput extends PickType(
  Valet,
  ['uid', 'displayName', 'licenseID', 'companyId', 'image'],
  InputType,
) {}
