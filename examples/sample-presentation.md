---
title: Cloud Migration Strategy
title_main: Cloud Migration Strategy
title_sub: AWS Infrastructure Modernisation for Acme Corp
client: Acme Corporation
prepared_by: Business Cloud Holdings Pty Ltd
date: 25 October 2025
version: 1.0
service_area: Cloud & Infrastructure
---

# Cloud Migration Strategy
## AWS Infrastructure Modernisation for Acme Corp

---

## Agenda

- Current State Assessment
- Cloud Strategy & Benefits
- Migration Approach
- Timeline & Milestones
- Investment Summary
- Next Steps

---

# Current State Assessment

---

## Infrastructure Overview

**Legacy Environment:**

- 150+ physical servers across 3 data centres
- End-of-life hardware (8-12 years old)
- Mixed operating systems (Windows Server 2008-2019, RHEL 6-8)
- Annual infrastructure costs: $2.4M

**Key Challenges:**

- Limited scalability and agility
- High operational overhead
- Increasing security vulnerabilities
- Rising maintenance costs

---

## Business Impact

| Factor | Current State | Target State |
|--------|--------------|--------------|
| Uptime SLA | 99.5% | 99.99% |
| Deployment Time | 4-6 weeks | Hours |
| Infrastructure Costs | $2.4M/year | $1.6M/year |
| Disaster Recovery | 24-48 hours | < 4 hours |

**Critical Business Drivers:**

1. Reduce operational costs by 35%
2. Improve application performance
3. Enable faster time-to-market
4. Enhance security posture

---

# Cloud Strategy & Benefits

---

## Why AWS Cloud?

**Strategic Advantages:**

- **Scalability**: Elastic compute and storage on-demand
- **Reliability**: 99.99% uptime SLA with multi-AZ deployment
- **Security**: Enterprise-grade compliance (ISO 27001, SOC 2, PCI DSS)
- **Cost Optimisation**: Pay-per-use model with reserved instance savings
- **Innovation**: Access to 200+ managed services

**Business Outcomes:**

- Reduce infrastructure costs by **35%**
- Improve deployment velocity by **10x**
- Enhance application resilience
- Enable global expansion

---

## Target Architecture

**AWS Services:**

- **Compute**: EC2, ECS, Lambda for serverless
- **Storage**: S3, EBS, EFS for file systems
- **Database**: RDS (MySQL, PostgreSQL), DynamoDB
- **Networking**: VPC, Direct Connect, Route 53
- **Security**: IAM, KMS, WAF, Shield

**Design Principles:**

1. High availability across multiple availability zones
2. Automated backup and disaster recovery
3. Infrastructure as Code (Terraform)
4. Zero-trust security model

---

# Migration Approach

---

## Migration Strategy

**Phased Approach (6R Framework):**

1. **Rehost** (Lift & Shift): 60% of workloads
2. **Replatform**: 25% with minimal optimisation
3. **Refactor**: 10% for cloud-native architectures
4. **Retire**: 5% legacy applications

**Migration Priorities:**

- Phase 1: Dev/Test environments (Months 1-2)
- Phase 2: Non-critical production (Months 3-4)
- Phase 3: Critical production workloads (Months 5-6)
- Phase 4: Optimisation & modernisation (Months 7-12)

---

## Risk Mitigation

**Key Risks & Controls:**

| Risk | Impact | Mitigation Strategy |
|------|--------|---------------------|
| Application downtime | High | Blue-green deployment, rollback plans |
| Data loss | Critical | Automated backups, replication |
| Cost overruns | Medium | Budget alerts, reserved instances |
| Skills gap | Medium | Training programs, BAC managed services |

**Success Factors:**

- Executive sponsorship and governance
- Cross-functional migration team
- Comprehensive testing protocols
- Change management and communication

---

# Timeline & Milestones

---

## Project Timeline

**Month 1-2: Foundation**
- AWS account setup and landing zone
- Network connectivity (Direct Connect)
- Migration tooling deployment
- Team training and enablement

**Month 3-4: Wave 1 Migration**
- Dev/Test workload migration
- Application validation
- Performance tuning
- Documentation

**Month 5-6: Wave 2 Migration**
- Production workload migration
- Cutover and validation
- Hypercare support
- Lessons learned

---

# Investment Summary

---

## Financial Overview

**Total Investment: $850K over 12 months**

- Migration Services: $420K
- AWS Infrastructure (Year 1): $320K
- Training & Enablement: $60K
- Contingency (10%): $50K

**Return on Investment:**

- Year 1 savings: $480K (reduced infrastructure costs)
- Year 2+ savings: $800K per year
- **Payback period: 18 months**
- **3-year NPV: $1.8M**

---

## Cost Comparison

| Category | Current (On-Prem) | AWS Cloud | Savings |
|----------|-------------------|-----------|---------|
| Compute & Storage | $1,400K | $960K | 31% |
| Networking | $380K | $240K | 37% |
| Maintenance | $420K | $180K | 57% |
| Staffing | $200K | $220K | -10% |
| **Total Annual** | **$2,400K** | **$1,600K** | **33%** |

*Note: AWS costs optimised with 3-year reserved instances and savings plans*

---

# Next Steps

---

## Immediate Actions

**Week 1-2:**

1. Executive steering committee approval
2. Finalise migration team resourcing
3. Engage BAC for detailed design workshop
4. Initiate AWS account procurement

**Week 3-4:**

1. Complete application discovery and dependency mapping
2. Detailed migration wave planning
3. Security and compliance review
4. Vendor contract finalisation

**Ready to Begin:**

Contact **cloudservices@businesscloud.com.au** to start your cloud journey.

---

# Thank You

## Questions?
