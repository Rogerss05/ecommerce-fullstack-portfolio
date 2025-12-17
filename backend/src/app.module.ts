import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsModule } from './products/products.module';
import { PaymentsModule } from './payments/payments.module';

@Module({
  imports: [
    // 1. Configuración de Variables de Entorno (.env)
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // 2. Configuración de Base de Datos (Postgres)
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        // Detectamos si estamos en Producción (Render) buscando la URL de la base de datos
        const isProduction = !!configService.get('DATABASE_URL');

        return {
          type: 'postgres',
          
          // Si existe la URL (Nube), la usa. Si no, usa los datos sueltos (Local).
          url: configService.get('DATABASE_URL'),
          host: configService.get('DB_HOST'),
          port: configService.get('DB_PORT'),
          username: configService.get('DB_USER'),
          password: configService.get('DB_PASSWORD'),
          database: configService.get('DB_NAME'),
          
          autoLoadEntities: true,
          synchronize: true, // Crea las tablas automáticamente (¡Ideal para este portafolio!)
          
          // Lógica de SSL:
          // En la nube (Neon) es OBLIGATORIO: { rejectUnauthorized: false }
          // En local (Tu PC) debe ser: false
          ssl: isProduction ? { rejectUnauthorized: false } : false,
        };
      },
      inject: [ConfigService],
    }),

    // 3. Tus Módulos
    ProductsModule,
    PaymentsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}