import { Resolver, Query, Mutation, Args } from '@nestjs/graphql'
import { CustomersService } from './customers.service.js'
import { Customer } from './entity/customer.entity.js'
import {
  FindManyCustomerArgs,
  FindUniqueCustomerArgs,
} from './dtos/find.args.js'
import { CreateCustomerInput } from './dtos/create-customer.input.js'
import { UpdateCustomerInput } from './dtos/update-customer.input.js'
import { checkRowLevelPermission } from '../../../common/auth/util.js'
import type { GetUserType } from 'src/common/types/index.js'
import {
  AllowAuthenticated,
  GetUser,
} from '../../../common/auth/auth.decorator.js'
import { PrismaService } from '../../../common/prisma/prisma.service.js'

@Resolver(() => Customer)
export class CustomersResolver {
  constructor(
    private readonly customersService: CustomersService,
    private readonly prisma: PrismaService,
  ) {}

  @AllowAuthenticated()
  @Mutation(() => Customer)
  createCustomer(
    @Args('createCustomerInput') args: CreateCustomerInput,
    @GetUser() user: GetUserType,
  ) {
    checkRowLevelPermission(user, args.uid)
    return this.customersService.create(args)
  }

  @Query(() => [Customer], { name: 'customers' })
  findAll(@Args() args: FindManyCustomerArgs) {
    return this.customersService.findAll(args)
  }

  @Query(() => Customer, { name: 'customer' })
  findOne(@Args() args: FindUniqueCustomerArgs) {
    return this.customersService.findOne(args)
  }

  @AllowAuthenticated()
  @Mutation(() => Customer)
  async updateCustomer(
    @Args('updateCustomerInput') args: UpdateCustomerInput,
    @GetUser() user: GetUserType,
  ) {
    const customer = await this.prisma.customer.findUnique({
      where: { uid: args.uid },
    })
    checkRowLevelPermission(user, customer?.uid)
    return this.customersService.update(args)
  }

  @AllowAuthenticated()
  @Mutation(() => Customer)
  async removeCustomer(
    @Args() args: FindUniqueCustomerArgs,
    @GetUser() user: GetUserType,
  ) {
    const customer = await this.prisma.customer.findUnique(args)
    checkRowLevelPermission(user, customer?.uid)
    return this.customersService.remove(args)
  }
}
