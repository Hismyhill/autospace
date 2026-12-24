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
import { CreateValetAssignment } from './dtos/create.dto.js'
import { ValetAssignmentQueryDto } from './dtos/query.dto.js'
import { UpdateValetAssignment } from './dtos/update.dto.js'
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
} from '@nestjs/swagger'
import { AllowAuthenticated, GetUser } from 'src/common/auth/auth.decorator.js'
import type { GetUserType } from 'src/common/types/index.js'
import { checkRowLevelPermission } from 'src/common/auth/util.js'
import { ValetAssignmentEntity } from './entity/valet-assignment.entity.js'

@ApiTags('valet-assignments')
@Controller('valet-assignments')
export class ValetAssignmentsController {
  constructor(private readonly prisma: PrismaService) {}

  @AllowAuthenticated()
  @ApiBearerAuth()
  @ApiCreatedResponse({ type: ValetAssignmentEntity })
  @Post()
  create(
    @Body() createValetAssignmentDto: CreateValetAssignment,
    @GetUser() user: GetUserType,
  ) {
    checkRowLevelPermission(user, user.uid)
    return this.prisma.valetAssignment.create({
      data: createValetAssignmentDto,
    })
  }

  @ApiOkResponse({ type: [ValetAssignmentEntity] })
  @Get()
  findAll(@Query() { skip, take, order, sortBy }: ValetAssignmentQueryDto) {
    return this.prisma.valetAssignment.findMany({
      ...(skip ? { skip: +skip } : null),
      ...(take ? { take: +take } : null),
      ...(sortBy ? { orderBy: { [sortBy]: order || 'asc' } } : null),
    })
  }

  @ApiOkResponse({ type: ValetAssignmentEntity })
  @Get(':id')
  findOne(@Param('id') bookingId: number) {
    return this.prisma.valetAssignment.findUnique({ where: { bookingId } })
  }

  @ApiOkResponse({ type: ValetAssignmentEntity })
  @ApiBearerAuth()
  @AllowAuthenticated()
  @Patch(':id')
  async update(
    @Param('id') bookingId: number,
    @Body() updateValetAssignmentDto: UpdateValetAssignment,
    @GetUser() user: GetUserType,
  ) {
    const valetAssignment = await this.prisma.valetAssignment.findUnique({
      where: { bookingId },
    })
    checkRowLevelPermission(user, user.uid)
    return this.prisma.valetAssignment.update({
      where: { bookingId },
      data: updateValetAssignmentDto,
    })
  }

  @ApiBearerAuth()
  @AllowAuthenticated()
  @Delete(':id')
  async remove(@Param('id') bookingId: number, @GetUser() user: GetUserType) {
    const valetAssignment = await this.prisma.valetAssignment.findUnique({
      where: { bookingId },
    })
    checkRowLevelPermission(user, user.uid)
    return this.prisma.valetAssignment.delete({ where: { bookingId } })
  }
}
