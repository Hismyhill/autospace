import { CreateReviewInput } from './create-review.input.js'
import { InputType, PartialType } from '@nestjs/graphql'
import { Review } from 'src/generated/prisma/client.js'

@InputType()
export class UpdateReviewInput extends PartialType(CreateReviewInput) {
  id: Review['id']
}
