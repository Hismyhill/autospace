import { Review } from 'src/generated/prisma/client.js'
import { IsDate, IsString, IsInt, IsOptional } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

export class ReviewEntity implements RestrictProperties<ReviewEntity, Review> {
  id: number
  rating: number
  @IsOptional()
  comment: string
  customerId: string
  garageId: number
  createdAt: Date
  updatedAt: Date
}
