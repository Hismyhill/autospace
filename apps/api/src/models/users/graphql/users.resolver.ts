import { Resolver, Query, Mutation, Args } from '@nestjs/graphql'
import { UsersService } from './users.service.js'
import { User } from './entity/user.entity.js'
import { FindManyUserArgs, FindUniqueUserArgs } from './dtos/find.args.js'
import {
  LoginInput,
  LoginOutput,
  RegisterWithCredentialsInput,
  RegisterWithProviderInput,
} from './dtos/create-user.input.js'
import { UpdateUserInput } from './dtos/update-user.input.js'
import { checkRowLevelPermission } from '../../../common/auth/util.js'
import type { GetUserType } from '../../../common/types/index.js'
import {
  AllowAuthenticated,
  GetUser,
} from '../../../common/auth/auth.decorator.js'
import { PrismaService } from '../../../common/prisma/prisma.service.js'

@Resolver(() => User)
export class UsersResolver {
  constructor(
    private readonly usersService: UsersService,
    private readonly prisma: PrismaService,
  ) {}

  // @AllowAuthenticated()
  @Mutation(() => User)
  async registerWithCredentials(
    @Args('registerUserWithCredentials') args: RegisterWithCredentialsInput,
  ) {
    return this.usersService.registerWithCredentials(args)
  }

  @Mutation(() => User)
  async registerWithProvider(
    @Args('registerUserWithProvider') args: RegisterWithProviderInput,
  ) {
    return this.usersService.registerWithProvider(args)
  }

  @Mutation(() => LoginOutput)
  async login(@Args('loginInput') args: LoginInput) {
    return this.usersService.login(args)
  }

  @AllowAuthenticated()
  @Query(() => User)
  whoami(@GetUser() user: GetUserType) {
    return this.usersService.findOne({ where: { uid: user.uid } })
  }

  @Query(() => [User], { name: 'users' })
  findAll(@Args() args: FindManyUserArgs) {
    return this.usersService.findAll(args)
  }

  @Query(() => User, { name: 'user' })
  findOne(@Args() args: FindUniqueUserArgs, @GetUser() user: GetUserType) {
    checkRowLevelPermission(user, args.where.uid)
    return this.usersService.findOne(args)
  }

  @AllowAuthenticated()
  @Mutation(() => User)
  async updateUser(
    @Args('updateUserInput') args: UpdateUserInput,
    @GetUser() user: GetUserType,
  ) {
    const userToUpdate = await this.prisma.user.findUnique({
      where: { uid: args.uid },
    })
    checkRowLevelPermission(user, userToUpdate?.uid)
    return this.usersService.update(args)
  }

  @AllowAuthenticated()
  @Mutation(() => User)
  async removeUser(
    @Args() args: FindUniqueUserArgs,
    @GetUser() user: GetUserType,
  ) {
    const userToDelete = await this.prisma.user.findUnique({
      where: { uid: args.where.uid },
    })
    checkRowLevelPermission(user, userToDelete?.uid)
    return this.usersService.remove(args)
  }
}
