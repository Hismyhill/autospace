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

import { ApiTags } from '@nestjs/swagger'

import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
} from '@nestjs/swagger'

import { PrismaService } from 'src/common/prisma/prisma.service.js'
import { CreateVerification } from './dtos/create.dto.js'
import { VerificationEntity } from './entity/verification.entity.js'
import { AllowAuthenticated, GetUser } from 'src/common/auth/auth.decorator.js'
import type { GetUserType } from 'src/common/types/index.js'
import { VerificationQueryDto } from './dtos/query.dto.js'
import { checkRowLevelPermission } from 'src/common/auth/util.js'
import { UpdateVerification } from './dtos/update.dto.js'

@ApiTags('verifications')
@Controller('verifications')
export class VerificationsController {
  constructor(private readonly prisma: PrismaService) {}

  @AllowAuthenticated()
  @ApiBearerAuth()
  @ApiCreatedResponse({ type: VerificationEntity })
  @Post()
  create(
    @Body() createVerificationDto: CreateVerification,
    @GetUser() user: GetUserType,
  ) {
    checkRowLevelPermission(user, user.uid)
    return this.prisma.verification.create({ data: createVerificationDto })
  }

  @ApiOkResponse({ type: [VerificationEntity] })
  @Get()
  findAll(@Query() { skip, take, order, sortBy }: VerificationQueryDto) {
    return this.prisma.verification.findMany({
      ...(skip ? { skip: +skip } : null),
      ...(take ? { take: +take } : null),
      ...(sortBy ? { orderBy: { [sortBy]: order || 'asc' } } : null),
    })
  }

  @ApiOkResponse({ type: VerificationEntity })
  @Get(':id')
  findOne(@Param('garageId') garageId: number) {
    return this.prisma.verification.findUnique({ where: { garageId } })
  }

  @ApiOkResponse({ type: VerificationEntity })
  @ApiBearerAuth()
  @AllowAuthenticated()
  @Patch(':id')
  async update(
    @Param('garageId') garageId: number,
    @Body() updateVerificationDto: UpdateVerification,
    @GetUser() user: GetUserType,
  ) {
    const verification = await this.prisma.verification.findUnique({
      where: { garageId },
    })
    checkRowLevelPermission(user, verification?.adminId)
    return this.prisma.verification.update({
      where: { garageId },
      data: updateVerificationDto,
    })
  }

  @ApiBearerAuth()
  @AllowAuthenticated()
  @Delete(':id')
  async remove(
    @Param('garageId') garageId: number,
    @GetUser() user: GetUserType,
  ) {
    const verification = await this.prisma.verification.findUnique({
      where: { garageId },
    })
    checkRowLevelPermission(user, verification?.adminId)
    return this.prisma.verification.delete({ where: { garageId } })
  }
}
