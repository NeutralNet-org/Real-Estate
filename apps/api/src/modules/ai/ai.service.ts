import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateKbArticleDto } from './dto/create-kb-article.dto';

@Injectable()
export class AiService {
  constructor(private prisma: PrismaService) {}

  // ==========================================
  // Semantic Vector & Mathematical Engine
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

  private cosineSimilarity(vecA: number[], vecB: number[]): number {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }
    if (normA === 0 || normB === 0) return 0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  // ==========================================
  // Knowledge Base Articles CRUD
  // ==========================================

  async createArticle(dto: CreateKbArticleDto, tenantId: string) {
    const embedding = this.generateEmbedding(`${dto.title} ${dto.content}`);
    return this.prisma.knowledgeBase.create({
      data: {
        tenantId,
        title: dto.title,
        content: dto.content,
        embedding,
      },
    });
  }

  async findArticles(tenantId: string) {
    return this.prisma.knowledgeBase.findMany({
      where: { tenantId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async deleteArticle(id: string, tenantId: string) {
    const article = await this.prisma.knowledgeBase.findFirst({
      where: { id, tenantId },
    });
    if (!article) {
      throw new NotFoundException(`Knowledge base article with ID "${id}" not found`);
    }

    return this.prisma.knowledgeBase.delete({
      where: { id },
    });
  }

  // ==========================================
  // RAG Query Vector Search Engine
  // ==========================================

  async queryAi(query: string, tenantId: string) {
    const queryVector = this.generateEmbedding(query);
    const articles = await this.prisma.knowledgeBase.findMany({
      where: { tenantId },
    });

    // Score and rank matches by Cosine Similarity
    const rankedMatches = articles
      .map(article => {
        const score = this.cosineSimilarity(queryVector, article.embedding as number[]);
        return { article, score };
      })
      .filter(match => match.score > 0.15) // Relevance threshold
      .sort((a, b) => b.score - a.score)
      .slice(0, 3); // Take top 3 matching contexts

    if (rankedMatches.length === 0) {
      return {
        answer: "I couldn't find specific company documents addressing your query. However, as your portal assistant, I can confirm we offer properties across residential and commercial sectors. Please let me know how I can help or check back shortly as we load more articles.",
        citations: [],
      };
    }

    // Formulate a response referencing contextual articles
    const contextLines = rankedMatches.map(match => `• [From "${match.article.title}"]: ${match.article.content}`).join('\n\n');
    const citations = rankedMatches.map(match => ({
      id: match.article.id,
      title: match.article.title,
      score: Math.round(match.score * 100) / 100,
    }));

    return {
      answer: `Based on our office policies and FAQs:\n\n${contextLines}\n\nI hope this answers your query! Please let me know if you need more details on these guidelines.`,
      citations,
    };
  }
}
