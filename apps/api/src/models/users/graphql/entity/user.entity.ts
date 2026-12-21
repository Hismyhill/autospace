import { Field, ObjectType } from '@nestjs/graphql'
import { User as UserType } from '../../../../generated/prisma/client.js'
import { RestrictProperties } from '../../../../common/dtos/common.input.js'

@ObjectType()
export class User implements RestrictProperties<User, UserType> {
  @Field(() => String)
  uid: string

  @Field(() => Date)
  createdAt: Date

  @Field(() => Date)
  updatedAt: Date

  @Field({ nullable: true })
  name: string | null

  @Field(() => String, { nullable: true })
  image: string | null
}
