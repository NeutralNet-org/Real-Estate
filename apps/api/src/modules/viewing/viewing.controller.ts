import { Controller, Get, Post, Patch, Param, Body, UseGuards, Req } from '@nestjs/common';
import { ViewingService } from './viewing.service';
import { BookViewingDto } from './dto/book-viewing.dto';
import { SubmitFeedbackDto } from './dto/submit-feedback.dto';
import { CheckoutViewingDto } from './dto/checkout-viewing.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@hybo/shared';

@Controller('viewings')
@UseGuards(JwtAuthGuard)
export class ViewingController {
  constructor(private viewingService: ViewingService) {}

  @Post()
  async book(@Req() req: any, @Body() body: BookViewingDto) {
    const tenantId = req.tenantId;
    return this.viewingService.bookViewing(body, tenantId);
  }

  @Get()
  async findAll(@Req() req: any) {
    const tenantId = req.tenantId;
    const user = req.user;

    let agentId = undefined;
    let clientId = undefined;

    if (user.role === UserRole.AGENT && user.agentProfile) {
      agentId = user.agentProfile.id;
    } else if (user.role === UserRole.CLIENT && user.clientProfile) {
      clientId = user.clientProfile.id;
    }

    return this.viewingService.findViewings(tenantId, { agentId, clientId });
  }

  @Get(':id')
  async findOne(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.viewingService.findOne(id, tenantId);
  }

  @Patch(':id/check-in')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async checkIn(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.viewingService.checkIn(id, tenantId);
  }

  @Patch(':id/check-out')
  @UseGuards(RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.AGENCY_ADMIN, UserRole.AGENT)
  async checkOut(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: CheckoutViewingDto,
  ) {
    const tenantId = req.tenantId;
    return this.viewingService.checkOut(id, body.notes, tenantId);
  }

  @Patch(':id/feedback')
  async submitFeedback(
    @Req() req: any,
    @Param('id') id: string,
    @Body() body: SubmitFeedbackDto,
  ) {
    const tenantId = req.tenantId;
    const userId = req.user.id;
    return this.viewingService.submitFeedback(id, body.feedback, userId, tenantId);
  }

  @Patch(':id/cancel')
  async cancel(@Req() req: any, @Param('id') id: string) {
    const tenantId = req.tenantId;
    return this.viewingService.cancelViewing(id, tenantId);
  }
}
