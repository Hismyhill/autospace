import { Garage } from 'src/generated/prisma/client.js'
import { IsDate, IsString, IsInt, IsOptional } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

export class GarageEntity implements RestrictProperties<GarageEntity, Garage> {
  id: number
  @IsOptional()
  displayName: string
  @IsOptional()
  description: string
  images: string[]
  companyId: number
  createdAt: Date
  updatedAt: Date
}
