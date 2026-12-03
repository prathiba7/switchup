import { Get, Controller } from '@nestjs/common'
import { uptime } from 'process';

@Controller('health')
export class HealthController {
  // GET /api/health — proves the API is alive.
  // Render calls this to check the service after every deploy.
  @Get()
  check() {
    return {
      status: 'ok',
      service: 'switchup-api',
      version: process.env.npm_package_version ?? 'dev',
    time: new Date().toISOString(),
      uptime: process.uptime()
    };
  }
}