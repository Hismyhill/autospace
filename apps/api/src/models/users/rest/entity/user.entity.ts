import { User } from '../../../../generated/prisma/client.js'
import { RestrictProperties } from '../../../../common/dtos/common.input.js'
import { IsOptional } from 'class-validator'

export class UserEntity implements RestrictProperties<UserEntity, User> {
  uid: string
  createdAt: Date
  updatedAt: Date
  @IsOptional()
  name: string | null
  @IsOptional()
  image: string | null
}
