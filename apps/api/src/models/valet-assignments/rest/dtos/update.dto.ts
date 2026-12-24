import { PartialType } from '@nestjs/swagger'
import { CreateValetAssignment } from './create.dto.js'
import { ValetAssignment } from 'src/generated/prisma/client.js'

export class UpdateValetAssignment extends PartialType(CreateValetAssignment) {
  bookingId: ValetAssignment['bookingId']
}
