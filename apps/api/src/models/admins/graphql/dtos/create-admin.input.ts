import { InputType, PickType } from '@nestjs/graphql'
import Admin from '../entity/admin.entity.js'

@InputType()
export class CreateAdminInput extends PickType(Admin, ['uid'], InputType) {}
