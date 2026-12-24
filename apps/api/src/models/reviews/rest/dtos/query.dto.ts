import { IsIn, IsOptional } from 'class-validator'
import { Prisma } from 'src/generated/prisma/client.js'
import { BaseQueryDto } from 'src/common/dtos/common.dto.js'

export class ReviewQueryDto extends BaseQueryDto {
  @IsOptional()
  @IsIn(Object.values(Prisma.ReviewScalarFieldEnum))
  sortBy?: string

  @IsOptional()
  @IsIn(Object.values(Prisma.ReviewScalarFieldEnum))
  searchBy?: string
}
