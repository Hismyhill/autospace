import { OmitType } from '@nestjs/swagger'
import { ReviewEntity } from '../entity/review.entity.js'

export class CreateReview extends OmitType(ReviewEntity, [
  'createdAt',
  'updatedAt',
  'id',
]) {}
