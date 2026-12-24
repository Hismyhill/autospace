import { Resolver, Query, Mutation, Args } from '@nestjs/graphql'
import { BookingTimeLinesService } from './booking-timelines.service.js'
import { BookingTimeLine } from './entity/booking-timeline.entity.js'
import {
  FindManyBookingTimeLineArgs,
  FindUniqueBookingTimeLineArgs,
} from './dtos/find.args.js'
import { CreateBookingTimeLineInput } from './dtos/create-booking-timeline.input.js'
import { UpdateBookingTimeLineInput } from './dtos/update-booking-timeline.input.js'
import { checkRowLevelPermission } from 'src/common/auth/util.js'
import type { GetUserType } from 'src/common/types/index.js'
import { AllowAuthenticated, GetUser } from 'src/common/auth/auth.decorator.js'
import { PrismaService } from 'src/common/prisma/prisma.service.js'

@Resolver(() => BookingTimeLine)
export class BookingTimeLinesResolver {
  constructor(
    private readonly bookingTimeLinesService: BookingTimeLinesService,
    private readonly prisma: PrismaService,
  ) {}

  @AllowAuthenticated()
  @Mutation(() => BookingTimeLine)
  createBookingTimeLine(
    @Args('createBookingTimeLineInput') args: CreateBookingTimeLineInput,
    @GetUser() user: GetUserType,
  ) {
    checkRowLevelPermission(user, user.uid)
    return this.bookingTimeLinesService.create(args)
  }

  @Query(() => [BookingTimeLine], { name: 'bookingTimeLines' })
  findAll(@Args() args: FindManyBookingTimeLineArgs) {
    return this.bookingTimeLinesService.findAll(args)
  }

  @Query(() => BookingTimeLine, { name: 'bookingTimeLine' })
  findOne(@Args() args: FindUniqueBookingTimeLineArgs) {
    return this.bookingTimeLinesService.findOne(args)
  }

  @AllowAuthenticated()
  @Mutation(() => BookingTimeLine)
  async updateBookingTimeLine(
    @Args('updateBookingTimeLineInput') args: UpdateBookingTimeLineInput,
    @GetUser() user: GetUserType,
  ) {
    const bookingTimeLine = await this.prisma.bookingTimeLine.findUnique({
      where: { id: args.id },
    })
    checkRowLevelPermission(user, user.uid)
    return this.bookingTimeLinesService.update(args)
  }

  @AllowAuthenticated()
  @Mutation(() => BookingTimeLine)
  async removeBookingTimeLine(
    @Args() args: FindUniqueBookingTimeLineArgs,
    @GetUser() user: GetUserType,
  ) {
    const bookingTimeLine = await this.prisma.bookingTimeLine.findUnique(args)
    checkRowLevelPermission(user, user.uid)
    return this.bookingTimeLinesService.remove(args)
  }
}
