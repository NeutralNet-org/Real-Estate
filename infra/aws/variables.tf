variable "aws_region" {
  type        = string
  default     = "af-south-1"
  description = "AWS Cape Town region for low-latency African market delivery"
}

variable "project_name" {
  type    = string
  default = "hybo-platform"
}

variable "environment" {
  type    = string
  default = "production"
}

variable "db_instance_class" {
  type    = string
  default = "db.t4g.medium"
}

variable "cloudflare_ipv4_cidrs" {
  type        = list(string)
  default     = ["173.245.48.0/20", "103.21.244.0/22", "104.16.0.0/13"]
  description = "Restrict ALB origin ingress to Cloudflare proxy IP ranges"
}
