import { ObjectType } from '@nestjs/graphql'
import { RestrictProperties } from 'src/common/dtos/common.input.js'
import { Admin as AdminType } from 'src/generated/prisma/client.js'

@ObjectType()
export default class Admin implements RestrictProperties<Admin, AdminType> {
  uid: string
  createdAt: Date
  updatedAt: Date

  // Todo Add below to make optional fields optional.
  // @Field({ nullable: true })
}
