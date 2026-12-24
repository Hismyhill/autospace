import { ObjectType } from '@nestjs/graphql'
import { Customer as CustomerType } from 'src/generated/prisma/client.js'
import { IsOptional } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@ObjectType()
export class Customer implements RestrictProperties<Customer, CustomerType> {
  uid: string
  createdAt: Date
  updatedAt: Date
  @IsOptional()
  displayName: string

  // Todo Add below to make optional fields optional.
  // @Field({ nullable: true })
}
