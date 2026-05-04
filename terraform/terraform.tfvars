aws_region = "eu-north-1"

vpc_id   = "vpc-0245204999c62da0c"
vpc_cidr = "172.31.0.0/16"

subnet_ids = [
  "subnet-0c8afdd76b2f4cfe0",
  "subnet-0dd6819244654a5ea",
  "subnet-0dd804a1910681d47"
]

control_plane_subnet_ids = [
  "subnet-0c8afdd76b2f4cfe0",
  "subnet-0dd6819244654a5ea",
  "subnet-0dd804a1910681d47"
]

cluster_name         = "my-eks-cluster"
kubernetes_version   = "1.33"

eks_managed_node_groups = {
  example = {
    ami_type       = "AL2023_x86_64_STANDARD"
    instance_types = ["m5.xlarge"]
    min_size       = 2
    max_size       = 10
    desired_size   = 2
  }
}

tags = {
  Environment = "Development"
  Project     = "EKS"
  ManagedBy   = "Terraform"
}