import { BadRequestException, Injectable } from '@nestjs/common'
import { FindManyUserArgs, FindUniqueUserArgs } from './dtos/find.args.js'
import { PrismaService } from '../../../common/prisma/prisma.service.js'
import {
  LoginInput,
  LoginOutput,
  RegisterWithCredentialsInput,
  RegisterWithProviderInput,
} from './dtos/create-user.input.js'
import { UpdateUserInput } from './dtos/update-user.input.js'
import * as bcrypt from 'bcryptjs'
import { v4 as uuid } from 'uuid'
import { JwtService } from '@nestjs/jwt'

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async registerWithProvider({
    uid,
    name,
    image,
    type,
  }: RegisterWithProviderInput) {
    return this.prisma.user.create({
      data: {
        uid,
        name,
        image,
        authProvider: {
          create: {
            type,
          },
        },
      },
    })
  }

  async registerWithCredentials({
    email,
    name,
    password,
    image,
  }: RegisterWithCredentialsInput) {
    const existingUser = await this.prisma.credentials.findUnique({
      where: { email },
    })

    if (existingUser)
      throw new BadRequestException('User already exist with this email')

    const salt = bcrypt.genSaltSync(10)
    const hashedPassword = bcrypt.hashSync(password, salt)

    const uid = uuid()
    return this.prisma.user.create({
      data: {
        uid,
        name,
        image,
        credentials: {
          create: { email, passwordHash: hashedPassword },
        },
        authProvider: {
          create: {
            type: 'CREDENTIALS',
          },
        },
      },
    })
  }

  async login({ email, password }: LoginInput): Promise<LoginOutput> {
    const credentials = await this.prisma.credentials.findUnique({
      where: { email },
    })

    if (!credentials) {
      throw new BadRequestException('Invalid email or password')
    }

    const isMatch = bcrypt.compareSync(password, credentials.passwordHash)
    if (!isMatch) {
      throw new BadRequestException('Invalid email or password')
    }

    const jwtToken = this.jwtService.sign(
      { uid: credentials.uid },
      {
        algorithm: 'HS256',
      },
    )
    // In a real application, you would generate a JWT token here
    return { token: jwtToken }
  }

  findAll(args: FindManyUserArgs) {
    return this.prisma.user.findMany(args)
  }

  findOne(args: FindUniqueUserArgs) {
    return this.prisma.user.findUnique(args)
  }

  update(updateUserInput: UpdateUserInput) {
    const { uid, ...data } = updateUserInput
    return this.prisma.user.update({
      where: { uid },
      data: data,
    })
  }

  remove(args: FindUniqueUserArgs) {
    return this.prisma.user.delete(args)
  }
}
