import { Company } from 'src/generated/prisma/client.js'
import { IsDate, IsString, IsInt } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

export class CompanyEntity implements RestrictProperties<
  CompanyEntity,
  Company
> {
  description: string | null
  id: number
  createdAt: Date
  updatedAt: Date
  displayName: string | null
}
