import { Resolver, Query, Mutation, Args } from '@nestjs/graphql'
import { CompaniesService } from './companies.service.js'
import { Company } from './entity/company.entity.js'
import { FindManyCompanyArgs, FindUniqueCompanyArgs } from './dtos/find.args.js'
import { CreateCompanyInput } from './dtos/create-company.input.js'
import { UpdateCompanyInput } from './dtos/update-company.input.js'
import { checkRowLevelPermission } from 'src/common/auth/util.js'
import type { GetUserType } from 'src/common/types/index.js'
import { AllowAuthenticated, GetUser } from 'src/common/auth/auth.decorator.js'
import { PrismaService } from 'src/common/prisma/prisma.service.js'

@Resolver(() => Company)
export class CompaniesResolver {
  constructor(
    private readonly companiesService: CompaniesService,
    private readonly prisma: PrismaService,
  ) {}

  @AllowAuthenticated('manager')
  @Mutation(() => Company)
  createCompany(@Args('createCompanyInput') args: CreateCompanyInput) {
    return this.companiesService.create(args)
  }

  @Query(() => [Company], { name: 'companies' })
  findAll(@Args() args: FindManyCompanyArgs) {
    return this.companiesService.findAll(args)
  }

  @Query(() => Company, { name: 'company' })
  findOne(@Args() args: FindUniqueCompanyArgs) {
    return this.companiesService.findOne(args)
  }

  @AllowAuthenticated('manager')
  @Mutation(() => Company)
  async updateCompany(
    @Args('updateCompanyInput') args: UpdateCompanyInput,
    @GetUser() user: GetUserType,
  ) {
    await this.prisma.company.findUnique({
      where: { id: args.id },
      include: { Managers: true },
    })
    checkRowLevelPermission(user, user.uid)
    return this.companiesService.update(args)
  }

  @AllowAuthenticated('manager')
  @Mutation(() => Company)
  async removeCompany(
    @Args() args: FindUniqueCompanyArgs,
    @GetUser() user: GetUserType,
  ) {
    await this.prisma.company.findUnique(args)
    checkRowLevelPermission(user, user.uid)
    return this.companiesService.remove(args)
  }
}
