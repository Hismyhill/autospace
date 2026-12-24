import { Injectable } from '@nestjs/common'
import {
  FindManyCustomerArgs,
  FindUniqueCustomerArgs,
} from './dtos/find.args.js'
import { PrismaService } from '../../../common/prisma/prisma.service.js'
import { CreateCustomerInput } from './dtos/create-customer.input.js'
import { UpdateCustomerInput } from './dtos/update-customer.input.js'

@Injectable()
export class CustomersService {
  constructor(private readonly prisma: PrismaService) {}
  create(createCustomerInput: CreateCustomerInput) {
    return this.prisma.customer.create({
      data: createCustomerInput,
    })
  }

  findAll(args: FindManyCustomerArgs) {
    return this.prisma.customer.findMany(args)
  }

  findOne(args: FindUniqueCustomerArgs) {
    return this.prisma.customer.findUnique(args)
  }

  update(updateCustomerInput: UpdateCustomerInput) {
    const { uid, ...data } = updateCustomerInput
    return this.prisma.customer.update({
      where: { uid },
      data: data,
    })
  }

  remove(args: FindUniqueCustomerArgs) {
    return this.prisma.customer.delete(args)
  }
}
