import { OmitType } from '@nestjs/swagger'
import { ValetEntity } from '../entity/valet.entity.js'

export class CreateValet extends OmitType(ValetEntity, [
  'createdAt',
  'updatedAt',
]) {}
