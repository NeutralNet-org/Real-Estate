import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateArticleDto } from './dto/create-article.dto';

@Injectable()
export class KbService {
  constructor(private prisma: PrismaService) {}

  // ==========================================
  // Semantic Vector Helper (Deterministic Hash)
  // ==========================================

  private generateEmbedding(text: string): number[] {
    const dimensions = [
      'maintenance', 'repair', 'plumbing', 'leak', 'toilet', 'broken', 'damage', 'fix',
      'rent', 'payment', 'lease', 'deposit', 'fee', 'charge', 'invoice', 'due',
      'booking', 'viewing', 'tour', 'visit', 'calendar', 'schedule', 'appointment', 'agent',
      'policy', 'legal', 'guideline', 'rule', 'contract', 'agreement', 'terms', 'privacy'
    ];
    const vector = new Array(dimensions.length).fill(0);
    const clean = text.toLowerCase();

    for (let i = 0; i < dimensions.length; i++) {
      if (clean.includes(dimensions[i])) {
        vector[i] = 1.0;
      }
    }

    const magnitude = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
    if (magnitude > 0) {
      for (let i = 0; i < dimensions.length; i++) {
        vector[i] /= magnitude;
      }
    }

    return vector;
  }

  // ==========================================
  // Articles CRUD
  // ==========================================

  async createArticle(dto: CreateArticleDto, tenantId: string) {
    const embedding = this.generateEmbedding(`${dto.title} ${dto.content}`);
    return this.prisma.knowledgeBase.create({
      data: {
        tenantId,
        title: dto.title,
        content: dto.content,
        category: dto.category || 'POLICY',
        fileUrl: dto.fileUrl || null,
        fileSize: dto.fileSize || null,
        fileType: dto.fileType || null,
        embedding,
      },
    });
  }

  async findArticles(tenantId: string, category?: string) {
    return this.prisma.knowledgeBase.findMany({
      where: {
        tenantId,
        ...(category && { category }),
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async deleteArticle(id: string, tenantId: string) {
    const article = await this.prisma.knowledgeBase.findFirst({
      where: { id, tenantId },
    });
    if (!article) {
      throw new NotFoundException(`Article with ID "${id}" not found`);
    }

    return this.prisma.knowledgeBase.delete({
      where: { id },
    });
  }
}
