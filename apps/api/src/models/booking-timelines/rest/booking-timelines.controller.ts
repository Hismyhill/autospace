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
import { CreateBookingTimeLine } from './dtos/create.dto.js'
import { BookingTimeLineQueryDto } from './dtos/query.dto.js'
import { UpdateBookingTimeLine } from './dtos/update.dto.js'
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
} from '@nestjs/swagger'
import { AllowAuthenticated, GetUser } from 'src/common/auth/auth.decorator.js'
import type { GetUserType } from 'src/common/types/index.js'
import { checkRowLevelPermission } from 'src/common/auth/util.js'
import { BookingTimeLineEntity } from './entity/booking-timeline.entity.js'

@ApiTags('booking-time-lines')
@Controller('booking-time-lines')
export class BookingTimeLinesController {
  constructor(private readonly prisma: PrismaService) {}

  @AllowAuthenticated()
  @ApiBearerAuth()
  @ApiCreatedResponse({ type: BookingTimeLineEntity })
  @Post()
  create(
    @Body() createBookingTimeLineDto: CreateBookingTimeLine,
    @GetUser() user: GetUserType,
  ) {
    checkRowLevelPermission(user, user.uid)
    return this.prisma.bookingTimeLine.create({
      data: createBookingTimeLineDto,
    })
  }

  @ApiOkResponse({ type: [BookingTimeLineEntity] })
  @Get()
  findAll(@Query() { skip, take, order, sortBy }: BookingTimeLineQueryDto) {
    return this.prisma.bookingTimeLine.findMany({
      ...(skip ? { skip: +skip } : null),
      ...(take ? { take: +take } : null),
      ...(sortBy ? { orderBy: { [sortBy]: order || 'asc' } } : null),
    })
  }

  @ApiOkResponse({ type: BookingTimeLineEntity })
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.prisma.bookingTimeLine.findUnique({ where: { id } })
  }

  @ApiOkResponse({ type: BookingTimeLineEntity })
  @ApiBearerAuth()
  @AllowAuthenticated()
  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() updateBookingTimeLineDto: UpdateBookingTimeLine,
    @GetUser() user: GetUserType,
  ) {
    const bookingTimeLine = await this.prisma.bookingTimeLine.findUnique({
      where: { id },
    })
    checkRowLevelPermission(user, user.uid)
    return this.prisma.bookingTimeLine.update({
      where: { id },
      data: updateBookingTimeLineDto,
    })
  }

  @ApiBearerAuth()
  @AllowAuthenticated()
  @Delete(':id')
  async remove(@Param('id') id: number, @GetUser() user: GetUserType) {
    const bookingTimeLine = await this.prisma.bookingTimeLine.findUnique({
      where: { id },
    })
    checkRowLevelPermission(user, user.uid)
    return this.prisma.bookingTimeLine.delete({ where: { id } })
  }
}
