import { ValetAssignment } from 'src/generated/prisma/client.js'
import { IsDate, IsString, IsInt, IsOptional } from 'class-validator'
import { RestrictProperties } from 'src/common/dtos/common.input.js'

export class ValetAssignmentEntity implements RestrictProperties<
  ValetAssignmentEntity,
  ValetAssignment
> {
  bookingId: number
  @IsOptional()
  pickupLat: number
  @IsOptional()
  returnLat: number
  @IsOptional()
  pickupLng: number
  @IsOptional()
  returnLng: number
  @IsOptional()
  pickupValetId: string
  @IsOptional()
  returnValetId: string
  createdAt: Date
  updatedAt: Date
}
