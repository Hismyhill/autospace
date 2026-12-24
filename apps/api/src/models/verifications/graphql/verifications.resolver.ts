import { Resolver, Query, Mutation, Args } from '@nestjs/graphql'
import { VerificationsService } from './verifications.service.js'
import { Verification } from './entity/verification.entity.js'
import {
  FindManyVerificationArgs,
  FindUniqueVerificationArgs,
} from './dtos/find.args.js'
import { CreateVerificationInput } from './dtos/create-verification.input.js'
import { UpdateVerificationInput } from './dtos/update-verification.input.js'
import { checkRowLevelPermission } from 'src/common/auth/util.js'
import { AllowAuthenticated, GetUser } from 'src/common/auth/auth.decorator.js'
import { PrismaService } from 'src/common/prisma/prisma.service.js'
import type { GetUserType } from 'src/common/types/index.js'

@Resolver(() => Verification)
export class VerificationsResolver {
  constructor(
    private readonly verificationsService: VerificationsService,
    private readonly prisma: PrismaService,
  ) {}

  @AllowAuthenticated()
  @Mutation(() => Verification)
  createVerification(
    @Args('createVerificationInput') args: CreateVerificationInput,
    @GetUser() user: GetUserType,
  ) {
    checkRowLevelPermission(user, user.uid)
    return this.verificationsService.create(args)
  }

  @Query(() => [Verification], { name: 'verifications' })
  findAll(@Args() args: FindManyVerificationArgs) {
    return this.verificationsService.findAll(args)
  }

  @Query(() => Verification, { name: 'verification' })
  findOne(@Args() args: FindUniqueVerificationArgs) {
    return this.verificationsService.findOne(args)
  }

  @AllowAuthenticated()
  @Mutation(() => Verification)
  async updateVerification(
    @Args('updateVerificationInput') args: UpdateVerificationInput,
    @GetUser() user: GetUserType,
  ) {
    const verification = await this.prisma.verification.findUnique({
      where: { garageId: args.garageId },
    })
    checkRowLevelPermission(user, user.uid)
    return this.verificationsService.update(args)
  }

  @AllowAuthenticated()
  @Mutation(() => Verification)
  async removeVerification(
    @Args() args: FindUniqueVerificationArgs,
    @GetUser() user: GetUserType,
  ) {
    const verification = await this.prisma.verification.findUnique(args)
    checkRowLevelPermission(user, user.uid)
    return this.verificationsService.remove(args)
  }
}
