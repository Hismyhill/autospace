import { Resolver, Query, Mutation, Args } from '@nestjs/graphql'
import { BookingsService } from './bookings.service.js'
import { Booking } from './entity/booking.entity.js'
import { FindManyBookingArgs, FindUniqueBookingArgs } from './dtos/find.args.js'
import { CreateBookingInput } from './dtos/create-booking.input.js'
import { UpdateBookingInput } from './dtos/update-booking.input.js'
import { checkRowLevelPermission } from 'src/common/auth/util.js'
import type { GetUserType } from 'src/common/types/index.js'
import { AllowAuthenticated, GetUser } from 'src/common/auth/auth.decorator.js'
import { PrismaService } from 'src/common/prisma/prisma.service.js'

@Resolver(() => Booking)
export class BookingsResolver {
  constructor(
    private readonly bookingsService: BookingsService,
    private readonly prisma: PrismaService,
  ) {}

  @AllowAuthenticated()
  @Mutation(() => Booking)
  createBooking(
    @Args('createBookingInput') args: CreateBookingInput,
    @GetUser() user: GetUserType,
  ) {
    checkRowLevelPermission(user, user.uid)
    return this.bookingsService.create(args)
  }

  @Query(() => [Booking], { name: 'bookings' })
  findAll(@Args() args: FindManyBookingArgs) {
    return this.bookingsService.findAll(args)
  }

  @Query(() => Booking, { name: 'booking' })
  findOne(@Args() args: FindUniqueBookingArgs) {
    return this.bookingsService.findOne(args)
  }

  @AllowAuthenticated()
  @Mutation(() => Booking)
  async updateBooking(
    @Args('updateBookingInput') args: UpdateBookingInput,
    @GetUser() user: GetUserType,
  ) {
    const booking = await this.prisma.booking.findUnique({
      where: { id: args.id },
    })
    checkRowLevelPermission(user, user.uid)
    return this.bookingsService.update(args)
  }

  @AllowAuthenticated()
  @Mutation(() => Booking)
  async removeBooking(
    @Args() args: FindUniqueBookingArgs,
    @GetUser() user: GetUserType,
  ) {
    const booking = await this.prisma.booking.findUnique(args)
    checkRowLevelPermission(user, user.uid)
    return this.bookingsService.remove(args)
  }
}
