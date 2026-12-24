import { InputType, PickType } from '@nestjs/graphql'
import { Slot } from '../entity/slot.entity.js'

@InputType()
export class CreateSlotInput extends PickType(
  Slot,
  [
    'displayName',
    'garageId',
    'height',
    'length',
    'pricePerHour',
    'type',
    'width',
  ],
  InputType,
) {}
