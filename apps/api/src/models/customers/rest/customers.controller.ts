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

import { PrismaService } from '../../../common/prisma/prisma.service.js'
import { ApiTags } from '@nestjs/swagger'
import { CreateCustomer } from './dtos/create.dto.js'
import { CustomerQueryDto } from './dtos/query.dto.js'
import { UpdateCustomer } from './dtos/update.dto.js'
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
} from '@nestjs/swagger'
import { CustomerEntity } from './entity/customer.entity.js'
import {
  AllowAuthenticated,
  GetUser,
} from '../../../common/auth/auth.decorator.js'
import type { GetUserType } from 'src/common/types/index.js'
import { checkRowLevelPermission } from '../../../common/auth/util.js'

@ApiTags('customers')
@Controller('customers')
export class CustomersController {
  constructor(private readonly prisma: PrismaService) {}

  @AllowAuthenticated()
  @ApiBearerAuth()
  @ApiCreatedResponse({ type: CustomerEntity })
  @Post()
  create(
    @Body() createCustomerDto: CreateCustomer,
    @GetUser() user: GetUserType,
  ) {
    checkRowLevelPermission(user, createCustomerDto.uid)
    return this.prisma.customer.create({ data: createCustomerDto })
  }

  @ApiOkResponse({ type: [CustomerEntity] })
  @Get()
  findAll(@Query() { skip, take, order, sortBy }: CustomerQueryDto) {
    return this.prisma.customer.findMany({
      ...(skip ? { skip: +skip } : null),
      ...(take ? { take: +take } : null),
      ...(sortBy ? { orderBy: { [sortBy]: order || 'asc' } } : null),
    })
  }

  @ApiOkResponse({ type: CustomerEntity })
  @Get(':id')
  findOne(@Param('uid') uid: string) {
    return this.prisma.customer.findUnique({ where: { uid } })
  }

  @ApiOkResponse({ type: CustomerEntity })
  @ApiBearerAuth()
  @AllowAuthenticated()
  @Patch(':uid')
  async update(
    @Param('uid') uid: string,
    @Body() updateCustomerDto: UpdateCustomer,
    @GetUser() user: GetUserType,
  ) {
    const customer = await this.prisma.customer.findUnique({ where: { uid } })
    checkRowLevelPermission(user, customer?.uid)
    return this.prisma.customer.update({
      where: { uid },
      data: updateCustomerDto,
    })
  }

  @ApiBearerAuth()
  @AllowAuthenticated()
  @Delete(':uid')
  async remove(@Param('uid') uid: string, @GetUser() user: GetUserType) {
    const customer = await this.prisma.customer.findUnique({ where: { uid } })
    checkRowLevelPermission(user, customer?.uid)
    return this.prisma.customer.delete({ where: { uid } })
  }
}
