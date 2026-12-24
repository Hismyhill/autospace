import { PartialType } from '@nestjs/swagger'
import { CreateAdmin } from './create.dto.js'
import { Admin } from 'src/generated/prisma/client.js'

export class UpdateAdmin extends PartialType(CreateAdmin) {
  uid: Admin['uid']
}
