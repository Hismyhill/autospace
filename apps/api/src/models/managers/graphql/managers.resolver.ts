import { Resolver, Query, Mutation, Args } from '@nestjs/graphql'
import { ManagersService } from './managers.service.js'
import { Manager } from './entity/manager.entity.js'
import { FindManyManagerArgs, FindUniqueManagerArgs } from './dtos/find.args.js'
import { CreateManagerInput } from './dtos/create-manager.input.js'
import { UpdateManagerInput } from './dtos/update-manager.input.js'
import { checkRowLevelPermission } from 'src/common/auth/util.js'
import type { GetUserType } from 'src/common/types/index.js'
import { AllowAuthenticated, GetUser } from 'src/common/auth/auth.decorator.js'
import { PrismaService } from 'src/common/prisma/prisma.service.js'

@Resolver(() => Manager)
export class ManagersResolver {
  constructor(
    private readonly managersService: ManagersService,
    private readonly prisma: PrismaService,
  ) {}

  @AllowAuthenticated()
  @Mutation(() => Manager)
  createManager(
    @Args('createManagerInput') args: CreateManagerInput,
    @GetUser() user: GetUserType,
  ) {
    checkRowLevelPermission(user, args.uid)
    return this.managersService.create(args)
  }

  @Query(() => [Manager], { name: 'managers' })
  findAll(@Args() args: FindManyManagerArgs) {
    return this.managersService.findAll(args)
  }

  @Query(() => Manager, { name: 'manager' })
  findOne(@Args() args: FindUniqueManagerArgs) {
    return this.managersService.findOne(args)
  }

  @AllowAuthenticated()
  @Mutation(() => Manager)
  async updateManager(
    @Args('updateManagerInput') args: UpdateManagerInput,
    @GetUser() user: GetUserType,
  ) {
    const manager = await this.prisma.manager.findUnique({
      where: { uid: args.uid },
    })
    checkRowLevelPermission(user, manager?.uid)
    return this.managersService.update(args)
  }

  @AllowAuthenticated()
  @Mutation(() => Manager)
  async removeManager(
    @Args() args: FindUniqueManagerArgs,
    @GetUser() user: GetUserType,
  ) {
    const manager = await this.prisma.manager.findUnique(args)
    checkRowLevelPermission(user, manager?.uid)
    return this.managersService.remove(args)
  }
}
