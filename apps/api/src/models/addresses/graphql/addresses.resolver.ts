import { Resolver, Query, Mutation, Args } from '@nestjs/graphql'
import { AddressesService } from './addresses.service.js'
import { Address } from './entity/address.entity.js'
import { FindManyAddressArgs, FindUniqueAddressArgs } from './dtos/find.args.js'
import { CreateAddressInput } from './dtos/create-address.input.js'
import { UpdateAddressInput } from './dtos/update-address.input.js'
import { checkRowLevelPermission } from 'src/common/auth/util.js'
import type { GetUserType } from 'src/common/types/index.js'
import { AllowAuthenticated, GetUser } from 'src/common/auth/auth.decorator.js'
import { PrismaService } from 'src/common/prisma/prisma.service.js'

@Resolver(() => Address)
export class AddressesResolver {
  constructor(
    private readonly addressesService: AddressesService,
    private readonly prisma: PrismaService,
  ) {}

  @AllowAuthenticated()
  @Mutation(() => Address)
  createAddress(
    @Args('createAddressInput') args: CreateAddressInput,
    @GetUser() user: GetUserType,
  ) {
    checkRowLevelPermission(user, user.uid)
    return this.addressesService.create(args)
  }

  @Query(() => [Address], { name: 'addresses' })
  findAll(@Args() args: FindManyAddressArgs) {
    return this.addressesService.findAll(args)
  }

  @Query(() => Address, { name: 'address' })
  findOne(@Args() args: FindUniqueAddressArgs) {
    return this.addressesService.findOne(args)
  }

  @AllowAuthenticated()
  @Mutation(() => Address)
  async updateAddress(
    @Args('updateAddressInput') args: UpdateAddressInput,
    @GetUser() user: GetUserType,
  ) {
    const address = await this.prisma.address.findUnique({
      where: { id: args.id },
    })
    checkRowLevelPermission(user, user.uid)
    return this.addressesService.update(args)
  }

  @AllowAuthenticated()
  @Mutation(() => Address)
  async removeAddress(
    @Args() args: FindUniqueAddressArgs,
    @GetUser() user: GetUserType,
  ) {
    const address = await this.prisma.address.findUnique(args)
    checkRowLevelPermission(user, user.uid)
    return this.addressesService.remove(args)
  }
}
