import { AdminEntity } from '../entity/admin.entity.js'
import { PickType } from '@nestjs/swagger'

export class CreateAdmin extends PickType(AdminEntity, ['uid']) {}
