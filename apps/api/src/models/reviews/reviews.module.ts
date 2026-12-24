import { Module } from '@nestjs/common'
import { ReviewsService } from './graphql/reviews.service.js'
import { ReviewsResolver } from './graphql/reviews.resolver.js'
import { ReviewsController } from './rest/reviews.controller.js'

@Module({
  providers: [ReviewsResolver, ReviewsService],
  exports: [ReviewsService],
  controllers: [ReviewsController],
})
export class ReviewsModule {}
