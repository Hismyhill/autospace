import { Valet } from 'src/generated/prisma/client.js'
import { IsDate, IsString, IsInt, IsOptional } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

export class ValetEntity implements RestrictProperties<ValetEntity, Valet> {
  uid: string
  licenseID: string
  createdAt: Date
  updatedAt: Date
  @IsOptional()
  companyId: number
  image: string
  displayName: string
}
