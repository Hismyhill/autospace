import { Field, ObjectType } from '@nestjs/graphql'
import { Prisma, Valet as ValetType } from 'src/generated/prisma/client.js'
import { IsOptional } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@ObjectType()
export class Valet implements RestrictProperties<Valet, ValetType> {
  uid: string
  licenseID: string
  createdAt: Date
  updatedAt: Date

  @Field({ nullable: true })
  displayName: string
  image: string | null
  companyId: number
  // Todo Add below to make optional fields optional.
  // @Field({ nullable: true })
}
