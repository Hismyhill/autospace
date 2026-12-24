import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common'

import { PrismaService } from 'src/common/prisma/prisma.service.js'
import { ApiTags } from '@nestjs/swagger'
import { CreateCompany } from './dtos/create.dto.js'
import { CompanyQueryDto } from './dtos/query.dto.js'
import { UpdateCompany } from './dtos/update.dto.js'
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
} from '@nestjs/swagger'
import { CompanyEntity } from './entity/company.entity.js'
import { AllowAuthenticated, GetUser } from 'src/common/auth/auth.decorator.js'
import type { GetUserType } from 'src/common/types/index.js'
import { checkRowLevelPermission } from 'src/common/auth/util.js'

@ApiTags('companies')
@Controller('companies')
export class CompaniesController {
  constructor(private readonly prisma: PrismaService) {}

  @AllowAuthenticated()
  @ApiBearerAuth()
  @ApiCreatedResponse({ type: CompanyEntity })
  @Post()
  create(
    @Body() createCompanyDto: CreateCompany,
    @GetUser() user: GetUserType,
  ) {
    checkRowLevelPermission(user, user.uid)
    return this.prisma.company.create({ data: createCompanyDto })
  }

  @ApiOkResponse({ type: [CompanyEntity] })
  @Get()
  findAll(@Query() { skip, take, order, sortBy }: CompanyQueryDto) {
    return this.prisma.company.findMany({
      ...(skip ? { skip: +skip } : null),
      ...(take ? { take: +take } : null),
      ...(sortBy ? { orderBy: { [sortBy]: order || 'asc' } } : null),
    })
  }

  @ApiOkResponse({ type: CompanyEntity })
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.prisma.company.findUnique({ where: { id } })
  }

  @ApiOkResponse({ type: CompanyEntity })
  @ApiBearerAuth()
  @AllowAuthenticated()
  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() updateCompanyDto: UpdateCompany,
    @GetUser() user: GetUserType,
  ) {
    const company = await this.prisma.company.findUnique({ where: { id } })
    checkRowLevelPermission(user, user.uid)
    return this.prisma.company.update({
      where: { id },
      data: updateCompanyDto,
    })
  }

  @ApiBearerAuth()
  @AllowAuthenticated()
  @Delete(':id')
  async remove(@Param('id') id: number, @GetUser() user: GetUserType) {
    const company = await this.prisma.company.findUnique({ where: { id } })
    checkRowLevelPermission(user, user.uid)
    return this.prisma.company.delete({ where: { id } })
  }
}
