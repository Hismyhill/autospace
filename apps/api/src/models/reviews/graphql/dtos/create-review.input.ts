import { InputType, PickType } from '@nestjs/graphql'
import { Review } from '../entity/review.entity.js'

@InputType()
export class CreateReviewInput extends PickType(
  Review,
  ['comment', 'customerId', 'garageId', 'rating'],
  InputType,
) {}
