import { IsIn, IsOptional } from 'class-validator'
import { Prisma } from 'src/generated/prisma/client.js'
import { BaseQueryDto } from 'src/common/dtos/common.dto.js'

export class AddressQueryDto extends BaseQueryDto {
  @IsOptional()
  @IsIn(Object.values(Prisma.AddressScalarFieldEnum))
  sortBy?: string

  @IsOptional()
  @IsIn(Object.values(Prisma.AddressScalarFieldEnum))
  searchBy?: string
}
