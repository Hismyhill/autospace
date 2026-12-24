import { PartialType } from '@nestjs/swagger'
import { CreateReview } from './create.dto.js'
import { Review } from 'src/generated/prisma/client.js'

export class UpdateReview extends PartialType(CreateReview) {
  id: Review['id']
}
