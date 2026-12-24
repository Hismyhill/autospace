import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common'

import { PrismaService } from 'src/common/prisma/prisma.service.js'
import { ApiTags } from '@nestjs/swagger'
import { CreateReview } from './dtos/create.dto.js'
import { ReviewQueryDto } from './dtos/query.dto.js'
import { UpdateReview } from './dtos/update.dto.js'
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
} from '@nestjs/swagger'
import { ReviewEntity } from './entity/review.entity.js'
import { AllowAuthenticated, GetUser } from 'src/common/auth/auth.decorator.js'
import type { GetUserType } from 'src/common/types/index.js'
import { checkRowLevelPermission } from 'src/common/auth/util.js'

@ApiTags('reviews')
@Controller('reviews')
export class ReviewsController {
  constructor(private readonly prisma: PrismaService) {}

  @AllowAuthenticated()
  @ApiBearerAuth()
  @ApiCreatedResponse({ type: ReviewEntity })
  @Post()
  create(@Body() createReviewDto: CreateReview, @GetUser() user: GetUserType) {
    checkRowLevelPermission(user, user.uid)
    return this.prisma.review.create({ data: createReviewDto })
  }

  @ApiOkResponse({ type: [ReviewEntity] })
  @Get()
  findAll(@Query() { skip, take, order, sortBy }: ReviewQueryDto) {
    return this.prisma.review.findMany({
      ...(skip ? { skip: +skip } : null),
      ...(take ? { take: +take } : null),
      ...(sortBy ? { orderBy: { [sortBy]: order || 'asc' } } : null),
    })
  }

  @ApiOkResponse({ type: ReviewEntity })
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.prisma.review.findUnique({ where: { id } })
  }

  @ApiOkResponse({ type: ReviewEntity })
  @ApiBearerAuth()
  @AllowAuthenticated()
  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() updateReviewDto: UpdateReview,
    @GetUser() user: GetUserType,
  ) {
    const review = await this.prisma.review.findUnique({ where: { id } })
    checkRowLevelPermission(user, user.uid)
    return this.prisma.review.update({
      where: { id },
      data: updateReviewDto,
    })
  }

  @ApiBearerAuth()
  @AllowAuthenticated()
  @Delete(':id')
  async remove(@Param('id') id: number, @GetUser() user: GetUserType) {
    const review = await this.prisma.review.findUnique({ where: { id } })
    checkRowLevelPermission(user, user.uid)
    return this.prisma.review.delete({ where: { id } })
  }
}
