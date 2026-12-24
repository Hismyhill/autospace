import { Manager } from 'src/generated/prisma/client.js'
import { IsDate, IsString, IsInt } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

export class ManagerEntity implements RestrictProperties<
  ManagerEntity,
  Manager
> {
  uid: string
  displayName: string | null
  companyId: number | null
  createdAt: Date
  updatedAt: Date
}
