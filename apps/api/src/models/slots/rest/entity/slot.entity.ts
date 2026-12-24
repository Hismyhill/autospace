import { Slot, SlotType } from 'src/generated/prisma/client.js'
import { IsDate, IsString, IsInt, IsOptional } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

export class SlotEntity implements RestrictProperties<SlotEntity, Slot> {
  id: number
  displayName: string
  pricePerHour: number
  length: number
  @IsOptional()
  width: number
  @IsOptional()
  height: number
  type: SlotType
  garageId: number
  createdAt: Date
  updatedAt: Date
}
