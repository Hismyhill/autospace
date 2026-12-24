import { PartialType } from '@nestjs/swagger'
import { CreateManager } from './create.dto.js'
import { Manager } from 'src/generated/prisma/client.js'

export class UpdateManager extends PartialType(CreateManager) {
  uid: Manager['uid']
}
