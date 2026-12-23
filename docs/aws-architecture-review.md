# AWS Architecture & Resilience Review (`af-south-1` Cape Town)

## 1. Scope Reviewed
- **Stack**: Next.js (App Router) + NestJS Node.js API behind Cloudflare, running on AWS `af-south-1` (ALB + 2 AZ App Tasks + RDS PostgreSQL Multi-AZ + Private S3 + SES + AWS Backup).
- **IaC Reference**: [`infra/aws/main.tf`](../infra/aws/main.tf)

## 2. Recovery Objectives & Failure Scenarios

| Failure Scenario | Target RTO | Target RPO | Design Mechanism |
| :--- | :--- | :--- | :--- |
| Single app server / AZ failure | < 60 sec | 0 | ALB health checks + 2 ECS/EC2 instances across `af-south-1a` & `af-south-1b` |
| RDS primary instance failure | 60–120 sec | 0 (sync) | RDS Multi-AZ synchronous standby automatic DNS failover |
| Accidental data corruption / bad migration | < 30 min | <= 5 min | RDS Point-in-Time Recovery (PITR) + pre-migration snapshot |
| Deleted upload object in S3 | < 5 min | 0 | S3 Versioning + MFA/Object Lock option on backup vault |
| Full `af-south-1` regional outage | 2–4 hours | <= 24 hours | Cross-region AWS Backup copy (`eu-west-1`) + Terraform redeploy |

## 3. Risk-Ranked Findings

1. **[HIGH] Origin Bypass Risk if ALB Accepts `0.0.0.0/0`:** Restrict ALB security group ingress exclusively to Cloudflare IPv4/IPv6 ranges and enforce an origin-verify header at WAF/ALB.
2. **[HIGH] Public Read Exposure on Uploaded PII / Receipts:** Enforce `aws_s3_bucket_public_access_block` (all 4 flags `true`), serve downloads only via short-lived IAM presigned URLs after RBAC verification, and quarantine uploads until ClamAV/GuardDuty Malware Protection marks them `CLEAN`.
3. **[MEDIUM] Missing Cross-Region Backup Copy in Single-Region Vault:** Configure an AWS Backup copy rule from `af-south-1` to `eu-west-1` for disaster recovery compliance.
4. **[MEDIUM] Unbounded DB Connections from Serverless/Container Scale-Out:** Place RDS Proxy (or PgBouncer) in front of RDS PostgreSQL so Node.js horizontal scaling never exhausts `max_connections`.
5. **[LOW] Static IAM User Keys in CI/CD:** Replace long-lived IAM keys with GitHub Actions OIDC federation assuming a least-privilege deployment role, and enforce IAM Identity Center + MFA for human operators across separate `production`, `staging`, and `training` accounts.

## 4. Indicative Monthly AWS Cost (`af-south-1`, Baseline)
- **RDS PostgreSQL `db.t4g.medium` Multi-AZ + 50 GB gp3**: ~\$115–\$135/mo
- **2x ECS Fargate / EC2 App Tasks (1 vCPU, 2 GB each)**: ~\$65–\$85/mo
- **Application Load Balancer + NAT Gateway (2 AZ)**: ~\$90–\$110/mo *(Cost-optimization tip: use 1 NAT Gateway in staging/training and VPC Gateway Endpoints for S3 to save ~\$35–\$70/mo without sacrificing production Multi-AZ app/DB resilience).*
- **S3 + AWS Backup + SES + CloudWatch**: ~\$20–\$35/mo
- **Estimated Total**: **~\$290–\$365/month** (reducible to **~\$225/month** with 1-year Compute/RDS Savings Plans + S3 VPC Gateway Endpoint).
