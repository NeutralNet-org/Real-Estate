import { Controller, Get, Post, Delete, Param, Body, Query, UseGuards, Req } from '@nestjs/common';
import { KbService } from './kb.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@hybo/shared';

@Controller('kb')
@UseGuards(JwtAuthGuard)
export class KbController {
  constructor(private kbService: KbService) {}

  @Post('articles')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN)
  async createArticle(@Req() req: any, @Body() body: CreateArticleDto) {
    const tenantId = req.tenantId;
    return this.kbService.createArticle(body, tenantId);
  }

  @Get('articles')
  async getArticles(
    @Req() req: any,
    @Query('category') category?: string,
  ) {
    const tenantId = req.tenantId;
    return this.kbService.findArticles(tenantId, category);
  }

  @Delete('articles/:id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN)
  async deleteArticle(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.kbService.deleteArticle(id, tenantId);
  }
}
