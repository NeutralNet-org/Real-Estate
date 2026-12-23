import { Controller, Get, Post, Delete, Param, Body, UseGuards, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { AiService } from './ai.service';
import { QueryAiDto } from './dto/query-ai.dto';
import { CreateKbArticleDto } from './dto/create-kb-article.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@hybo/shared';

@Controller('ai')
export class AiController {
  constructor(private aiService: AiService) {}

  @Post('query')
  @HttpCode(HttpStatus.OK)
  async query(@Req() req: any, @Body() body: QueryAiDto) {
    const tenantId = req.tenantId;
    return this.aiService.queryAi(body.query, tenantId);
  }

  @Post('knowledge-base')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN)
  async createArticle(@Req() req: any, @Body() body: CreateKbArticleDto) {
    const tenantId = req.tenantId;
    return this.aiService.createArticle(body, tenantId);
  }

  @Get('knowledge-base')
  @UseGuards(JwtAuthGuard)
  async getArticles(@Req() req: any) {
    const tenantId = req.tenantId;
    return this.aiService.findArticles(tenantId);
  }

  @Delete('knowledge-base/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN)
  async deleteArticle(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.aiService.deleteArticle(id, tenantId);
  }
}
