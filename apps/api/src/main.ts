import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

try {
  process.loadEnvFile()
} catch {
  
}
async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  app.setGlobalPrefix('api');
   const origins = (process.env.WEB_ORIGIN ?? 'http://localhost:3000')
    .split(',')
    .map((o) => o.trim());
  app.enableCors({ origin: origins, credentials: true });
   const port = Number(process.env.PORT ?? 4000)
  await app.listen(port, '0.0.0.0');
  console.log(`SwitchUp API running on port ${port}`);
}

await bootstrap();
