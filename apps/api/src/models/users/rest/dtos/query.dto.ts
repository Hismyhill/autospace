import { IsIn, IsOptional } from 'class-validator'
import { BaseQueryDto } from 'src/common/dtos/common.dto.js'
import { Prisma } from 'src/generated/prisma/client.js'
// import { BaseQueryDto } from '../../../../common/dtos/common.dto.js'
// import { Prisma } from 'src/generated/prisma/client.js'

export class UserQueryDto extends BaseQueryDto {
  @IsOptional()
  @IsIn(Object.values(Prisma.UserScalarFieldEnum))
  sortBy?: string

  @IsOptional()
  @IsIn(Object.values(Prisma.UserScalarFieldEnum))
  searchBy?: string
}
