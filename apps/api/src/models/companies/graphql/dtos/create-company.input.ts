import { InputType, PickType } from '@nestjs/graphql'
import { Company } from '../entity/company.entity.js'

@InputType()
export class CreateCompanyInput extends PickType(
  Company,
  ['description', 'displayName', 'id'],
  InputType,
) {
  managerId: string
}
