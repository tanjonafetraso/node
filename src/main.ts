import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Configuration Swagger
  const config = new DocumentBuilder()
    .setTitle('API Users & Postes')
    .setDescription('Documentation de l’API pour la gestion des utilisateurs et postes')
    .setVersion('1.0')
    .addBearerAuth() // si tu ajoutes JWT plus tard
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('🚀 Swagger disponible sur : http://localhost:3000/api');
}
bootstrap();
