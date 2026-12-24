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
import { NotFoundException } from '@nestjs/common'

import { ApiTags } from '@nestjs/swagger'
import type { CreateAdmin } from './dtos/create.dto.js'
import type { AdminQueryDto } from './dtos/query.dto.js'
import type { UpdateAdmin } from './dtos/update.dto.js'
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
} from '@nestjs/swagger'

import { PrismaService } from 'src/common/prisma/prisma.service.js'
import { AllowAuthenticated, GetUser } from 'src/common/auth/auth.decorator.js'
import { AdminEntity } from './entity/admin.entity.js'
import type { GetUserType } from 'src/common/types/index.js'
import { checkRowLevelPermission } from 'src/common/auth/util.js'

@ApiTags('admins')
@Controller('admins')
export class AdminsController {
  constructor(private readonly prisma: PrismaService) {}

  @AllowAuthenticated()
  @ApiBearerAuth()
  @ApiCreatedResponse({ type: AdminEntity })
  @Post()
  create(@Body() createAdminDto: CreateAdmin, @GetUser() user: GetUserType) {
    checkRowLevelPermission(user, createAdminDto.uid)
    return this.prisma.admin.create({ data: createAdminDto })
  }

  @ApiOkResponse({ type: [AdminEntity] })
  @Get()
  findAll(@Query() { skip, take, order, sortBy }: AdminQueryDto) {
    return this.prisma.admin.findMany({
      ...(skip ? { skip: +skip } : null),
      ...(take ? { take: +take } : null),
      ...(sortBy ? { orderBy: { [sortBy]: order || 'asc' } } : null),
    })
  }

  @ApiOkResponse({ type: AdminEntity })
  @Get(':uid')
  findOne(@Param('uid') uid: string) {
    return this.prisma.admin.findUnique({ where: { uid } })
  }

  @ApiOkResponse({ type: AdminEntity })
  @ApiBearerAuth()
  @AllowAuthenticated()
  @Patch(':uid')
  async update(
    @Param('uid') uid: string,
    @Body() updateAdminDto: UpdateAdmin,
    @GetUser() user: GetUserType,
  ) {
    const admin = await this.prisma.admin.findUnique({ where: { uid } })
    if (!admin) throw new NotFoundException('Admin not found')
    checkRowLevelPermission(user, admin.uid)
    return this.prisma.admin.update({
      where: { uid },
      data: updateAdminDto,
    })
  }

  @ApiBearerAuth()
  @AllowAuthenticated()
  @Delete(':uid')
  async remove(@Param('uid') uid: string, @GetUser() user: GetUserType) {
    const admin = await this.prisma.admin.findUnique({ where: { uid } })
    if (!admin) throw new NotFoundException('Admin not found')
    checkRowLevelPermission(user, admin.uid)
    return this.prisma.admin.delete({ where: { uid } })
  }
}
