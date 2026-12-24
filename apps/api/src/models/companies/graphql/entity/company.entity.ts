import { Field, ObjectType } from '@nestjs/graphql'
import { Company as CompanyType } from 'src/generated/prisma/client.js'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

@ObjectType()
export class Company implements RestrictProperties<Company, CompanyType> {
  @Field({ nullable: true })
  description: string
  createdAt: Date
  updatedAt: Date
  id: number
  @Field({ nullable: true })
  displayName: string
  // Todo Add below to make optional fields optional.
  // @Field({ nullable: true })
}
