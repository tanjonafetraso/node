import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { PosteModule } from './poste/poste.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [UserModule, PosteModule,
      TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'nestdb',
      autoLoadEntities: true,
      synchronize: true,   // ⚠ en production: mettre false
    }),AuthModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
