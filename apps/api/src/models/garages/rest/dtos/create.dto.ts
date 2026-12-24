import { OmitType } from '@nestjs/swagger'
import { GarageEntity } from '../entity/garage.entity.js'

export class CreateGarage extends OmitType(GarageEntity, [
  'createdAt',
  'updatedAt',
  'id',
]) {}
