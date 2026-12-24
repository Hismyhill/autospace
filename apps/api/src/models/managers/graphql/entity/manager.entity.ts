import { Field, ObjectType } from '@nestjs/graphql'
import { Manager as ManagerType } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@ObjectType()
export class Manager implements RestrictProperties<Manager, ManagerType> {
  uid: string
  createdAt: Date
  updatedAt: Date

  @Field({ nullable: true })
  companyId: number
  displayName: string
  // Todo Add below to make optional fields optional.
  // @Field({ nullable: true })
}
