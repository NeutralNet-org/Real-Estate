output "alb_dns_name" {
  value = aws_lb.web.dns_name
}

output "rds_endpoint" {
  value     = aws_db_instance.postgres.endpoint
  sensitive = true
}

output "private_uploads_bucket" {
  value = aws_s3_bucket.uploads.bucket
}
