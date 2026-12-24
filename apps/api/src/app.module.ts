import { Module } from '@nestjs/common'
import { AppController } from './app.controller.js'
import { AppService } from './app.service.js'
import { join } from 'path'
import { ConfigModule } from '@nestjs/config'
import { PrismaModule } from './common/prisma/prisma.module.js'
import { UsersModule } from './models/users/users.module.js'
import { JwtModule } from '@nestjs/jwt'
import { AdminsModule } from './models/admins/admins.module.js'
import { CustomersModule } from './models/customers/customers.module.js'
import { AddressesModule } from './models/addresses/addresses.module.js'
import { BookingsModule } from './models/bookings/bookings.module.js'
import { BookingTimelinesModule } from './models/booking-timelines/booking-timelines.module.js'
import { CompaniesModule } from './models/companies/companies.module.js'
import { GaragesModule } from './models/garages/garages.module.js'
import { ManagersModule } from './models/managers/managers.module.js'
import { ReviewsModule } from './models/reviews/reviews.module.js'
import { SlotsModule } from './models/slots/slots.module.js'
import { ValetAssignmentsModule } from './models/valet-assignments/valet-assignments.module.js'
import { ValetsModule } from './models/valets/valets.module.js'
import { VerificationsModule } from './models/verifications/verifications.module.js'

// Move into util lib
const MAX_AGE = 24 * 60 * 60

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', join(process.cwd(), 'apps/api/.env')],
    }),
    JwtModule.registerAsync({
      global: true,
      imports: [ConfigModule],
      useFactory: () => {
        const secret = process.env.JWT_SECRET
        if (!secret) throw new Error('JWT_SECRET must have a value')

        return {
          secret,
          signOptions: { expiresIn: MAX_AGE },
        }
      },
    }),
    PrismaModule,
    UsersModule,
    AdminsModule,
    CustomersModule,
    AddressesModule,
    BookingsModule,
    BookingTimelinesModule,
    CompaniesModule,
    GaragesModule,
    ManagersModule,
    ReviewsModule,
    SlotsModule,
    ValetAssignmentsModule,
    ValetsModule,
    VerificationsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
