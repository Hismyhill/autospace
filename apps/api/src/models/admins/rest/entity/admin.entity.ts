import type { AdminModel } from '@prisma//models/Admin.js'
import { IsDate, IsString } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

export class AdminEntity implements RestrictProperties<
  AdminEntity,
  AdminModel
> {
  //   @IsString()
  uid: string

  //   @IsDate()
  createdAt: Date

  //   @IsDate()
  updatedAt: Date
}
