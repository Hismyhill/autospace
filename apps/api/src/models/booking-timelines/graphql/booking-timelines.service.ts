import { Injectable } from '@nestjs/common'
import {
  FindManyBookingTimeLineArgs,
  FindUniqueBookingTimeLineArgs,
} from './dtos/find.args.js'
import { PrismaService } from 'src/common/prisma/prisma.service.js'
import { CreateBookingTimeLineInput } from './dtos/create-booking-timeline.input.js'
import { UpdateBookingTimeLineInput } from './dtos/update-booking-timeline.input.js'

@Injectable()
export class BookingTimeLinesService {
  constructor(private readonly prisma: PrismaService) {}
  create(createBookingTimeLineInput: CreateBookingTimeLineInput) {
    return this.prisma.bookingTimeLine.create({
      data: createBookingTimeLineInput,
    })
  }

  findAll(args: FindManyBookingTimeLineArgs) {
    return this.prisma.bookingTimeLine.findMany(args)
  }

  findOne(args: FindUniqueBookingTimeLineArgs) {
    return this.prisma.bookingTimeLine.findUnique(args)
  }

  update(updateBookingTimeLineInput: UpdateBookingTimeLineInput) {
    const { id, ...data } = updateBookingTimeLineInput
    return this.prisma.bookingTimeLine.update({
      where: { id },
      data: data,
    })
  }

  remove(args: FindUniqueBookingTimeLineArgs) {
    return this.prisma.bookingTimeLine.delete(args)
  }
}
