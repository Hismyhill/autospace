import { OmitType } from '@nestjs/swagger'
import { AddressEntity } from '../entity/address.entity.js'

export class CreateAddress extends OmitType(AddressEntity, [
  'createdAt',
  'updatedAt',
  'id',
]) {}
