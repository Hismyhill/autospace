import { InputType, PickType } from '@nestjs/graphql'
import { ValetAssignment } from '../entity/valet-assignment.entity.js'

@InputType()
export class CreateValetAssignmentInput extends PickType(
  ValetAssignment,
  [
    'bookingId',
    'pickupLat',
    'pickupLng',
    'pickupValetId',
    'returnLat',
    'returnLng',
    'returnValetId',
  ],
  InputType,
) {}
