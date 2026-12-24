import { CreateValetAssignmentInput } from './create-valet-assignment.input.js'
import { InputType, PartialType } from '@nestjs/graphql'
import { ValetAssignment } from 'src/generated/prisma/client.js'

@InputType()
export class UpdateValetAssignmentInput extends PartialType(
  CreateValetAssignmentInput,
) {
  bookingId: ValetAssignment['bookingId']
}
