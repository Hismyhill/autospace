import {
  Field,
  InputType,
  ObjectType,
  PickType,
  registerEnumType,
} from '@nestjs/graphql'
import { User } from '../entity/user.entity.js'
import { AuthProviderType } from '../../../../generated/prisma/enums.js'

registerEnumType(AuthProviderType, {
  name: 'AuthProviderType',
})

@InputType()
export class RegisterWithProviderInput extends PickType(
  User,
  ['uid', 'name', 'image'],
  InputType,
) {
  @Field(() => AuthProviderType)
  type: AuthProviderType
}

@InputType()
export class RegisterWithCredentialsInput {
  @Field(() => String)
  name: string

  @Field(() => String)
  email: string

  @Field(() => String)
  password: string

  @Field({ nullable: true })
  image: string
}

@InputType()
export class LoginInput extends PickType(
  RegisterWithCredentialsInput,
  ['email', 'password'],
  InputType,
) {}

@ObjectType()
export class LoginOutput {
  token: string
}

// @InputType()
// export class CreateUserInput extends RegisterWithCredentialsInput {}
