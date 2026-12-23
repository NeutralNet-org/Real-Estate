# AWS Production Deployment Blueprint (`af-south-1` Cape Town)

This Terraform blueprint provisions the production topology for the multi-country Next.js + NestJS + PostgreSQL platform behind Cloudflare:

- **Region**: `af-south-1` (Cape Town) across 2 Availability Zones
- **Ingress**: Cloudflare WAF/CDN -> Application Load Balancer (restricted to Cloudflare CIDRs)
- **Compute**: ECS Fargate cluster running Next.js & NestJS containers across 2 AZs
- **Database**: Amazon RDS for PostgreSQL (`multi_az = true`, encrypted storage, Secrets Manager master password, 14-day PITR retention)
- **Storage**: Private S3 bucket (`block_public_* = true`, SSE-AES256, versioning enabled) for uploaded enquiry/competition attachments
- **Backups**: AWS Backup daily vault plan + RDS automated snapshots

> Note: The live demo is hosted on Render + Neon PostgreSQL for zero-cost portfolio review; this directory models the production AWS target via Infrastructure as Code.
