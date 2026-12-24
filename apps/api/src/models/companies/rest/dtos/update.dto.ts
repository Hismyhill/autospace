import { PartialType } from '@nestjs/swagger'
import { CreateCompany } from './create.dto.js'
import { Company } from 'src/generated/prisma/client.js'

export class UpdateCompany extends PartialType(CreateCompany) {
  id: Company['id']
}
