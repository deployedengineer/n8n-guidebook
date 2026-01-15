---
id: p1
title: Centralized Credential Management with Scoped Access
category: Policies & Best Practice
themes:
  - Security
  - Cost Control
level: Basic
notes: |
  Have your core IT/SRE team provision and manage company-wide credentials rather than allowing individual users to bring their own. Share credentials into specific projects where only authorized users can access them.

  **Key Benefits:**
  - Prevents accidental credential exposure in workflows
  - Enables cost controls at the service provider level (daily/weekly/monthly caps)
  - Allows tiered access: lower-cap dev keys for all users, restricted prod keys for reviewed workflows only
  - Centralizes credential rotation and audit trails

  **Implementation Strategy:**
  - Create separate credential sets for dev, staging, and production environments
  - Set API usage caps at the service level (LLM providers, cloud services)
  - Restrict production credentials to the production n8n instance only
links:
  - text: n8n RBAC and Project-Based Access Control
    url: https://docs.n8n.io/user-management/rbac/
  - text: n8n Environments Feature for Dev/Staging/Prod Separation
    url: https://docs.n8n.io/source-control-environments/understand/environments/

---
id: p2
title: Credential Rotation Schedule
category: Policies & Best Practice
themes:
  - Security
level: Intermediate
notes: |
  Establish a documented credential rotation policy aligned with IT Ops standards. Rotation frequency should reflect the sensitivity of data and cost impact of the service.

  **Rotation Tiers:**
  - **High sensitivity** (payment processors, HR systems): every 30 days
  - **Medium sensitivity** (API keys, third-party services): every 90 days
  - **Low sensitivity** (public integrations): every 180 days

  **Process:**
  - Set calendar reminders for rotation dates
  - Generate new credentials in the target service
  - Update in n8n via the credentials interface
  - Test workflows to confirm functionality
  - Deactivate old credentials in the source service

links:
  - text: NIST Cybersecurity Framework - Access Control
    url: https://csrc.nist.gov/publications/detail/sp/800-53/rev-5

---
id: p3
title: Git-Based Workflow Scanning for Security Violations
category: Policies & Best Practice
themes:
  - Security
  - Reliability
level: Advanced
notes: |
  When using n8n's Environments feature to commit workflows as code to Git, scan the committed JSON files for security violations using automated tools, similar to code scanning in traditional software development.

  **Typical Violations to Flag:**
  - Hardcoded secrets in workflow JSON or Code node expressions
  - Use of dangerous nodes (Code, HTTP Request) calling unvetted domains
  - Unvalidated or publicly exposed webhook endpoints
  - Suspicious or unverified community node usage

  **Process:**
  - Implement pre-commit hooks to catch secrets before they're pushed
  - Use CI/CD pipeline scans (GitHub Actions, GitLab CI) to check all commits
  - Route violations to IT/Cybersecurity for review with workflow owner
  - Track findings and remediation status in a ticketing system

links:
  - text: n8n Source Control and Environments
    url: https://docs.n8n.io/source-control-environments/understand/environments/
  - text: Secret Detection Best Practices (General)
    url: https://owasp.org/www-community/attacks/Sensitive_Data_Exposure

---
id: p4
title: Pre-Activation Review Checklist
category: Policies & Best Practice
themes:
  - Security
  - Reliability
  - Cost Control
level: Intermediate
notes: |
  Require central IT or nominated admins to review all workflows before they are activated in production. Use a standardized checklist to assess security, stability, and cost risks.

  **Pre-Activation Review Checklist:**
  - ✓ Credentials use the n8n credential selector (not hardcoded)
  - ✓ Webhook/API inputs are validated for type, range, and length
  - ✓ Error handling is configured with appropriate alerts
  - ✓ AI/LLM guardrails are set (tokens, rate limits, costs)
  - ✓ External HTTP requests use HTTPS only and target approved domains
  - ✓ Loops are bounded; no unbounded iterations that could spike costs
  - ✓ Code nodes contain no hardcoded secrets or suspicious imports
  - ✓ Sensitive data (PII, API keys) is excluded from logs
  - ✓ Workflow permissions match intended user access
  - ✓ Error alerts and estimated execution costs are documented
  - ✓ Tested with sample data and confirmed to work as expected

  **Review Cadence:**
  - All production workflows require review before activation
  - High-risk workflows (cost-intensive, PII-handling) get expedited reviews
  - Updates to existing workflows also require review if they change logic or integrations

links:
  - text: n8n Workflow Deployment Best Practices
    url: https://docs.n8n.io/user-management/best-practices/

---
id: p5
title: Update and Patch Policy
category: Policies & Best Practice
themes:
  - Security
  - Reliability
level: Intermediate
notes: |
  Maintain a documented policy for applying n8n updates and security patches. Define procedures for testing, approval, rollback, and communication.

  **Policy Components:**
  - **Security patches:** Apply within 7 days of release
  - **Minor updates:** Apply within 30 days in non-production; schedule for production
  - **Major version upgrades:** Test in staging first; plan maintenance window
  - **Rollback procedure:** Document steps to revert if issues arise
  - **Communication:** Notify users of planned maintenance windows 48 hours in advance

  **Staging Environment Testing:**
  - Reproduce production data and workflow configurations
  - Test all critical workflows post-update
  - Verify integrations still function
  - Confirm performance is acceptable

links:
  - text: n8n Release Notes and Version History
    url: https://github.com/n8n-io/n8n/releases

---
id: p6
title: Backup and Disaster Recovery Policy
category: Policies & Best Practice
themes:
  - Reliability
level: Intermediate
notes: |
  Establish a backup strategy that covers the n8n database, configurations, and workflows. Define recovery objectives (RTO and RPO) and test recovery procedures regularly.

  **What to Back Up:**
  - PostgreSQL database (credentials, execution history, user data)
  - Workflow definitions (JSON exports or Git commits)
  - n8n configuration and environment variables (encrypted)
  - Encryption keys used for credential encryption

  **Recovery Targets:**
  - **RTO (Recovery Time Objective):** e.g., restore service within 4 hours
  - **RPO (Recovery Point Objective):** e.g., lose no more than last 24 hours of data

  **Testing:**
  - Perform monthly restore drills to a non-production environment
  - Verify data integrity and workflow functionality post-restore
  - Document any issues and adjust procedures accordingly

links:
  - text: PostgreSQL Backup Best Practices
    url: https://www.postgresql.org/docs/current/backup.html

---
id: te1
title: Projects and RBAC for Workflow Isolation
category: Technical Enforcement
themes:
  - Security
level: Basic
notes: |
  Use n8n's Projects feature to isolate workflows and credentials by business domain, sensitivity level, or team. Assign role-based access control (RBAC) with granular permissions.

  **Project Structure Example:**
  - **Finance-prod:** Admin = Finance Lead; Editor = Finance Devs; Viewer = Auditors
  - **HR-prod:** Admin = HR Manager; Editor = HR Devs; Viewer = Auditors
  - **IT-Monitoring:** Viewer = All users (read-only audit visibility)

  **Access Levels:**
  - **Admin:** Create, edit, delete workflows and credentials; manage project members
  - **Editor:** Create and edit workflows; use project credentials
  - **Viewer:** Read-only access; monitor executions and view results

  **Security Benefits:**
  - Prevents cross-team access to sensitive data and credentials
  - Limits blast radius if a workflow is compromised
  - Enables per-project cost tracking and quota enforcement

links:
  - text: n8n RBAC and Projects Documentation
    url: https://docs.n8n.io/user-management/rbac/projects/

---
id: te2
title: Enforce Multi-Factor Authentication (MFA)
category: Technical Enforcement
themes:
  - Security
level: Basic
notes: |
  Enable MFA for all n8n users, especially admins and users with access to sensitive projects. MFA significantly reduces the risk of unauthorized access via credential compromise.

  **MFA Methods Supported:**
  - TOTP (Time-based One-Time Password) via authenticator apps (Google Authenticator, Authy, Microsoft Authenticator)
  - Email-based codes (Enterprise)

  **Implementation:**
  - Require MFA at login for all users
  - Enforce MFA for service accounts and automation users
  - Test MFA setup during user onboarding
  - Establish break-glass procedures for account recovery if MFA is lost

links:
  - text: n8n User Management and Authentication
    url: https://docs.n8n.io/user-management/

---
id: te3
title: Security Environment Variables Configuration
category: Technical Enforcement
themes:
  - Security
level: Intermediate
notes: |
  Configure n8n's security-focused environment variables to harden your instance and align with organizational IT policies. These control encryption, access restrictions, and node availability.

  **Priority Settings:**
  - **`N8N_ENCRYPTION_KEY`:** Master key for encrypting stored credentials (set once, rotate carefully)
  - **`N8N_BLOCK_ENV_ACCESS_IN_NODE`:** Prevent Code nodes from accessing environment variables (blocks secret exfiltration)
  - **`N8N_BLOCK_FILE_ACCESS_TO_N8N_FILES`:** Block file access to internal n8n configuration
  - **`N8N_COMMUNITY_PACKAGES_ENABLED=false`:** Disable community nodes entirely to reduce supply-chain risk
  - **`N8N_UNVERIFIED_PACKAGES_ENABLED=false`:** Block unverified third-party packages even if community packages are enabled
  - **`NODES_EXCLUDE`:** Allowlist of dangerous nodes (Code, HTTP Request, Execute Command) to restrict by default
  - **`N8N_PYTHON_ENABLED=false`:** Disable Python execution if not needed

  **File-Based Secrets:**
  - Use `_FILE` variants (e.g., `N8N_ENCRYPTION_KEY_FILE`) in container environments to load secrets from mounted files instead of plaintext env vars

links:
  - text: n8n Security Environment Variables
    url: https://docs.n8n.io/hosting/configuration/environment-variables/security/
  - text: n8n Node Configuration Environment Variables
    url: https://docs.n8n.io/hosting/configuration/environment-variables/nodes/

---
id: te4
title: Task Runners for Isolated Code Execution
category: Technical Enforcement
themes:
  - Security
level: Advanced
notes: |
  Deploy external task runners to isolate the execution of Code nodes (JavaScript, Python) from the main n8n process. This sandboxing prevents malicious or errant code from affecting the entire platform.

  **Architecture:**
  - Main n8n instance receives requests and queues execution tasks
  - Separate worker containers execute Code nodes in isolated environments
  - If a worker crashes or consumes excessive resources, others continue unaffected

  **Benefits:**
  - **Isolation:** Buggy or malicious Code nodes cannot crash n8n
  - **Resource control:** Workers have independent CPU, memory, and timeout limits
  - **Scaling:** Add/remove workers independently based on demand
  - **Module restriction:** Configure which Node.js/Python packages workers can import

  **Configuration:**
  - Set `N8N_RUNNERS_ENABLED=true` and `N8N_RUNNERS_MODE=external` on main instance
  - Deploy runners as separate containers with resource limits
  - Restrict allowed modules via environment variables on runners

links:
  - text: n8n Task Runners and External Execution
    url: https://docs.n8n.io/hosting/configuration/task-runners/
  - text: Hardening Task Runners
    url: https://docs.n8n.io/hosting/securing/hardening-task-runners/

---
id: te5
title: PostgreSQL Database for Production
category: Technical Enforcement
themes:
  - Reliability
  - Security
level: Basic
notes: |
  Use only PostgreSQL (13+) in production deployments. SQLite is suitable only for small, non-critical single-user instances.

  **Why PostgreSQL is Required:**
  - Supports queue mode and horizontal scaling (SQLite cannot)
  - Provides robust transaction support and data integrity
  - Enables connection pooling and high concurrency
  - Allows encrypted backups and point-in-time recovery
  - Supports read replicas for analytics without impacting main instance

  **Security Configuration:**
  - Enable SSL/TLS for all database connections
  - Use strong authentication credentials
  - Restrict network access to database (internal IP only)
  - Enable audit logging for sensitive operations
  - Perform regular encrypted backups

links:
  - text: n8n Supported Databases and Configuration
    url: https://docs.n8n.io/hosting/configuration/supported-databases-settings/
  - text: PostgreSQL Security Best Practices
    url: https://www.postgresql.org/docs/current/sql-syntax.html

---
id: te6
title: Queue Mode for Scalability and Reliability
category: Technical Enforcement
themes:
  - Reliability
  - Cost Control
level: Advanced
notes: |
  Deploy n8n in queue mode to separate webhook ingestion from workflow execution, enabling horizontal scaling and preventing resource contention.

  **Architecture:**
  - **Main instance:** Handles webhooks, triggers, UI, and authentication (stateless)
  - **Worker instances:** Execute workflows from a shared Redis queue (horizontally scalable)
  - **Redis broker:** Message queue connecting main instance to workers

  **Reliability Benefits:**
  - Webhook floods don't block UI access or other workflows
  - Heavy workflows in one worker don't impact others
  - Workers can be restarted without losing queued tasks
  - Workflows can be fairly load-balanced across workers

  **Scaling Strategy:**
  - Monitor queue depth; add workers when backlog builds
  - Run separate worker pools for different risk profiles (e.g., untrusted vs. critical workflows)
  - Configure concurrency limits per worker to control resource usage

links:
  - text: n8n Queue Mode Configuration
    url: https://docs.n8n.io/hosting/scaling/queue-mode/

---
id: te7
title: Execution and Database Environment Variables
category: Technical Enforcement
themes:
  - Reliability
  - Cost Control
level: Intermediate
notes: |
  Configure execution and database environment variables to optimize performance, control resource usage, and enforce reliability policies.

  **Key Execution Variables:**
  - **`EXECUTIONS_DATA_SAVE_ON_PROGRESS=true`:** Save workflow execution snapshots; enables better recovery from crashes
  - **`EXECUTIONS_DATA_PRUNE=true`:** Automatically prune old execution records to manage database size
  - **`EXECUTIONS_DATA_MAX_AGE=2592000`:** Retention time (in seconds); e.g., 30 days before auto-purging
  - **`QUEUE_CONCURRENCY`:** Number of concurrent workflow executions per worker

  **Key Database Variables:**
  - **`DB_SSL_MODE=require`:** Enforce TLS for database connections
  - **`DB_POOL_SIZE`:** Connection pool size for database (tune based on concurrency)

  **Cost Control Variables:**
  - **`EXECUTIONS_MODE=queue`:** Required for fair scheduling and preventing single workflows from monopolizing resources
  - **`WEBHOOK_TUNNEL_REDIS_HOST`:** Use Redis for webhook queueing in distributed setups

links:
  - text: n8n Execution Environment Variables
    url: https://docs.n8n.io/hosting/configuration/environment-variables/executions/
  - text: n8n Database Configuration
    url: https://docs.n8n.io/hosting/configuration/environment-variables/database/

---
id: ue1
title: MFA and Secure Password Practices
category: User Education
themes:
  - Security
level: Basic
notes: |
  Train all n8n users on MFA setup and strong password practices. This is the first line of defense against unauthorized account access.

  **Key Topics:**
  - Why MFA matters: reduces brute force attack success by 99%+
  - How to set up TOTP in n8n (step-by-step with screenshots)
  - Password best practices: length > complexity; use passphrases
  - Never reuse passwords across services
  - Store passwords in an enterprise password manager
  - Report suspicious login attempts immediately

  **Delivery:**
  - Include in onboarding for all new n8n users
  - Refresher training quarterly or after security incidents
  - Make MFA setup mandatory before granting n8n access

links:
  - text: n8n Authentication and MFA Setup Guide
    url: https://docs.n8n.io/user-management/

---
id: ue2
title: Credential Security and Handling
category: User Education
themes:
  - Security
level: Basic
notes: |
  Educate all workflow creators on proper credential handling to prevent accidental exposure or misuse.

  **Core Training Topics:**
  - Always use n8n's credential selector (never hardcode API keys, tokens, or passwords in workflows)
  - Never copy/paste credentials into Code nodes or expressions
  - Understand credential scoping: credentials are project-level and cannot be viewed by users outside the project
  - Report suspected credential leaks immediately to IT
  - Do not share API keys outside your team; request IT to provision shared credentials if needed
  - Credentials expire: notify IT if you suspect a credential is stale

  **Real-World Scenarios:**
  - "My API key stopped working" → Check with IT; may need rotation
  - "I need a Stripe key to test my workflow" → Request a dev key from IT, not a prod key
  - "Can I save this credential as a text file for backup?" → No; IT manages backups securely

links:
  - text: n8n Credential Management Best Practices
    url: https://docs.n8n.io/user-management/best-practices/

---
id: ue3
title: Execution Triggers and Cost Awareness
category: User Education
themes:
  - Cost Control
level: Basic
notes: |
  Teach all n8n users how execution triggers work and how to avoid high-cost mistakes like unbounded loops or excessive polling.

  **Trigger Types and Costs:**
  - **Webhooks:** One execution per incoming request (low cost if properly rate-limited)
  - **Scheduled timers:** One execution per trigger interval; e.g., every hour = 24 executions/day
  - **Polling triggers:** One execution per interval; frequent polling = high cost
  - **Event-based triggers:** One execution per event (varies by source)

  **Common Mistakes to Avoid:**
  - Scheduled trigger set to every 1 minute = 525,600 executions/year; confirm this is intentional
  - Loop over 10,000 items = 10,000 executions in one workflow run
  - Webhook deployed to public URL without rate limiting = unlimited requests possible

  **Questions Before Deploying:**
  - "How often will this workflow run per day?" (estimate executions × cost per execution)
  - "What happens if an external API is down?" (will loops retry infinitely?)
  - "Is this cost-efficient?" (could I batch or reduce frequency?)

links:
  - text: n8n Execution Model and Counting
    url: https://docs.n8n.io/workflows/executions/

---
id: ue4
title: Workflow Testing and Error Handling
category: User Education
themes:
  - Reliability
  - Cost Control
level: Intermediate
notes: |
  Train workflow creators to thoroughly test and implement error handling before deploying to production.

  **Testing Best Practices:**
  - Test workflows with sample data before activating in production
  - Test error scenarios: What happens if an API call fails? What if input data is invalid?
  - Estimate execution cost during testing; run a small subset of data first
  - Use development credentials (with lower API caps) for non-production testing

  **Error Handling Requirements:**
  - Configure error handlers to catch and log failures gracefully
  - Alert the workflow owner when failures occur
  - Do not expose sensitive data in error messages shown to end users
  - Log enough detail for IT support to troubleshoot

  **Pre-Deployment Validation:**
  - Run the workflow 5–10 times with realistic data
  - Verify the workflow completes without manual intervention
  - Check that execution time is acceptable
  - Confirm cost estimates based on test runs

links:
  - text: n8n Error Handling Best Practices
    url: https://docs.n8n.io/workflows/error-handling/

---
id: ue5
title: Looping, Batching, and Rate Limiting
category: User Education
themes:
  - Cost Control
  - Reliability
level: Intermediate
notes: |
  Teach workflow creators how to use loops, batching, and rate limiting responsibly to control costs and avoid system overload.

  **Loop Risks and Best Practices:**
  - Loops execute once per item in the loop array; looping over 100k items = 100k executions
  - Always bound loops: set a maximum iteration count
  - Use "Split in Batches" node to break large datasets into manageable chunks (e.g., 100 items per batch)
  - Combine with a "Wait" node to spread load over time

  **Batching Pattern:**
