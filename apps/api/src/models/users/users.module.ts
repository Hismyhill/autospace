import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { UsersController } from './rest/users.controller.js'
import { UsersResolver } from './graphql/users.resolver.js'
import { UsersService } from './graphql/users.service.js'

@Module({
  imports: [JwtModule.register({ secret: process.env.JWT_SECRET })],
  providers: [UsersResolver, UsersService],
  exports: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}
