import { Resolver, Query, Mutation, Args } from '@nestjs/graphql'
import { AdminsService } from './admins.service.js'
import Admin from './entity/admin.entity.js'
import { FindManyAdminArgs, FindUniqueAdminArgs } from './dtos/find.args.js'
import { CreateAdminInput } from './dtos/create-admin.input.js'
import { UpdateAdminInput } from './dtos/update-admin.input.js'
import { checkRowLevelPermission } from 'src/common/auth/util.js'
import type { GetUserType } from 'src/common/types/index.js'
import { AllowAuthenticated, GetUser } from 'src/common/auth/auth.decorator.js'
import { PrismaService } from 'src/common/prisma/prisma.service.js'
import { NotFoundException } from '@nestjs/common'

@Resolver(() => Admin)
export class AdminsResolver {
  constructor(
    private readonly adminsService: AdminsService,
    private readonly prisma: PrismaService,
  ) {}

  @AllowAuthenticated('admin')
  @Mutation(() => Admin)
  createAdmin(
    @Args('createAdminInput', { type: () => CreateAdminInput })
    args: CreateAdminInput,
    @GetUser() user: GetUserType,
  ) {
    checkRowLevelPermission(user, args.uid)
    return this.adminsService.create(args)
  }

  @Query(() => [Admin], { name: 'admins' })
  findAll(@Args() args: FindManyAdminArgs) {
    return this.adminsService.findAll(args)
  }

  @Query(() => Admin, { name: 'admin' })
  findOne(@Args() args: FindUniqueAdminArgs) {
    return this.adminsService.findOne(args)
  }

  @AllowAuthenticated()
  @Mutation(() => Admin)
  async updateAdmin(
    @Args('updateAdminInput', { type: () => UpdateAdminInput })
    args: UpdateAdminInput,
    @GetUser() user: GetUserType,
  ) {
    const admin = await this.prisma.admin.findUnique({
      where: { uid: args.uid },
    })
    if (!admin) throw new NotFoundException('Admin not found')
    checkRowLevelPermission(user, admin.uid)
    return this.adminsService.update(args)
  }

  @AllowAuthenticated()
  @Mutation(() => Admin)
  async removeAdmin(
    @Args() args: FindUniqueAdminArgs,
    @GetUser() user: GetUserType,
  ) {
    const admin = await this.prisma.admin.findUnique(args)
    if (!admin) throw new NotFoundException('Admin not found')
    checkRowLevelPermission(user, admin.uid)
    return this.adminsService.remove(args)
  }
}
