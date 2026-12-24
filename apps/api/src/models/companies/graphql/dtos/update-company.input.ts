import { CreateCompanyInput } from './create-company.input.js'
import { InputType, PartialType } from '@nestjs/graphql'
import { Company } from 'src/generated/prisma/client.js'

@InputType()
export class UpdateCompanyInput extends PartialType(CreateCompanyInput) {
  id: Company['id']
}
