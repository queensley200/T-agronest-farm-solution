import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      { name: 'AUTH_SERVICE', transport: Transport.TCP, options: { port: 3001 } },
      { name: 'USERS_SERVICE', transport: Transport.TCP, options: { port: 3002 } },
      { name: 'PRODUCTS_SERVICE', transport: Transport.TCP, options: { port: 3003 } },
      { name: 'ORDERS_SERVICE', transport: Transport.TCP, options: { port: 3004 } },
    ]),
  ],
})
export class AppModule {}


//original boilerplate code commented out

// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';

// @Module({
//   imports: [],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}
