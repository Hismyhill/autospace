import { Field, ObjectType } from '@nestjs/graphql'
import {
  $Enums,
  SlotType as SlotEntity,
  Slot as SlotType,
} from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@ObjectType()
export class Slot implements RestrictProperties<Slot, SlotType> {
  createdAt: Date
  updatedAt: Date
  displayName: string
  garageId: number
  id: number
  length: number
  pricePerHour: number
  @Field({ nullable: true })
  width: number
  @Field({ nullable: true })
  height: number
  @Field(() => $Enums.SlotType)
  type: SlotEntity
  // Todo Add below to make optional fields optional.
  // @Field({ nullable: true })
}
