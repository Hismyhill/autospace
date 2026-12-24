import { BadRequestException, Injectable } from '@nestjs/common'
import { FindManyCompanyArgs, FindUniqueCompanyArgs } from './dtos/find.args.js'
import { PrismaService } from 'src/common/prisma/prisma.service.js'
import { CreateCompanyInput } from './dtos/create-company.input.js'
import { UpdateCompanyInput } from './dtos/update-company.input.js'

@Injectable()
export class CompaniesService {
  constructor(private readonly prisma: PrismaService) {}

  async create({ description, displayName, managerId }: CreateCompanyInput) {
    const manager = await this.prisma.manager.findUnique({
      where: { uid: managerId },
    })
    if (manager)
      throw new BadRequestException('Manager is already assigned to a company')
    return this.prisma.company.create({
      data: {
        description,
        displayName,
        Managers: { connect: { uid: managerId } },
      },
    })
  }

  findAll(args: FindManyCompanyArgs) {
    return this.prisma.company.findMany(args)
  }

  findOne(args: FindUniqueCompanyArgs) {
    return this.prisma.company.findUnique(args)
  }

  update(updateCompanyInput: UpdateCompanyInput) {
    const { id, ...data } = updateCompanyInput
    return this.prisma.company.update({
      where: { id },
      data: data,
    })
  }

  remove(args: FindUniqueCompanyArgs) {
    return this.prisma.company.delete(args)
  }
}
