
**Benefits:**
- Users see only workflows they have permission to access
- Credentials not shared across teams; each team's keys are isolated
- Execution costs can be attributed to projects
- Audit logs can be filtered by project
links:
- text: n8n RBAC and Role Types
  url: https://docs.n8n.io/user-management/rbac/role-types/
- text: n8n Projects
  url: https://docs.n8n.io/user-management/rbac/projects/

---
id: te2
title: Enforce MFA for All Users (especially Admins)
category: Technical Enforcement
themes:
- Security
level: Basic
notes: |
Enforce multi-factor authentication (MFA) for all n8n users, with particular emphasis on admin and privileged accounts. MFA blocks credential compromise and brute force attacks.

**Implementation:**
- Enable MFA in n8n settings; TOTP (Google Authenticator, Authy) is the standard method
- Require MFA on first login for all users; make it mandatory, not optional
- For admin/owner accounts: use hardware security keys (FIDO2) if possible; backup recovery codes must be securely stored
- Shorter session TTLs for MFA-protected accounts (e.g., 1–2 hours for admins)
- Monitor failed MFA attempts; lock account after N failed attempts

**Configuration:**
- Environment variable: `N8N_AUTH_TOTP_ENABLED=true`
- Integrate with SSO (SAML, OIDC) where MFA can be enforced at the identity provider level
links:
- text: n8n Two-Factor Authentication Setup
  url: https://docs.n8n.io/user-management/mfa/
- text: NIST MFA Best Practices
  url: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63-3.pdf

---
id: te3
title: Security-Focused Environment Variables Configuration
category: Technical Enforcement
themes:
- Security
level: Intermediate
notes: |
Configure n8n's security-related environment variables to harden the instance and comply with organizational IT policies. These controls restrict dangerous capabilities and reduce attack surface.

**Critical Variables to Set:**
- `N8N_ENCRYPTION_KEY` or `N8N_ENCRYPTION_KEY_FILE`: Master encryption key for credentials at rest (required)
- `N8N_BLOCK_ENV_ACCESS_IN_NODE=true`: Prevent Code nodes and expressions from accessing environment variables, blocking secret leakage
- `N8N_BLOCK_FILE_ACCESS_TO_N8N_FILES=true`: Prevent nodes from reading n8n's internal config and credential files
- `N8N_RESTRICT_FILE_ACCESS_TO=/allowed/path1:/allowed/path2`: Allowlist directories that file-access nodes can read
- `N8N_COMMUNITY_PACKAGES_ENABLED=false`: Disable community nodes entirely to eliminate supply-chain risk
- `N8N_VERIFIED_PACKAGES_ENABLED=false`: If you must allow community nodes, at least block unverified ones
- `NODES_EXCLUDE=code,executeCommand,pythonFunction`: Disable dangerous or unnecessary nodes by name
- `NODE_FUNCTION_ALLOW_BUILTIN=fs,path,crypto`: Narrow allowlist of Node.js built-ins available to Code nodes

**Recommended Additional Settings:**
- `N8N_BASIC_AUTH_ACTIVE=true` + `N8N_BASIC_AUTH_USER` + `N8N_BASIC_AUTH_PASSWORD`: Add HTTP basic auth layer
- `N8N_USER_MANAGEMENT_DISABLED=false`: Enable per-user accounts (do not disable for multi-user setups)
- Database SSL: `DB_SSL_MODE=require`, `DB_SSL_CA=<path>`, `DB_SSL_REJECT_UNAUTHORIZED=true`
- `N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS=true`: Enforce 0600 on config file

**Sensitive Variables Use `_FILE` Pattern:**
- `N8N_ENCRYPTION_KEY_FILE` (instead of plaintext N8N_ENCRYPTION_KEY)
- `N8N_BASIC_AUTH_PASSWORD_FILE` (instead of plaintext N8N_BASIC_AUTH_PASSWORD)
- `DB_PASSWORD_FILE` (instead of plaintext DB_PASSWORD)
- This prevents secrets from appearing in docker inspect or ps output
links:
- text: n8n Security Environment Variables
  url: https://docs.n8n.io/hosting/configuration/environment-variables/security/
- text: n8n Node Configuration Environment Variables
  url: https://docs.n8n.io/hosting/configuration/environment-variables/nodes/
- text: n8n Task Runners Configuration
  url: https://docs.n8n.io/hosting/configuration/task-runners/
- text: n8n External Secrets Configuration
  url: https://docs.n8n.io/hosting/configuration/environment-variables/external-secrets/

---
id: te4
title: Isolate Code Execution with External Task Runners
category: Technical Enforcement
themes:
- Security
- Reliability
level: Advanced
notes: |
Run Code nodes (JavaScript and Python execution) in isolated, external task runner containers rather than in the main n8n process. This prevents malicious or buggy code from crashing the platform or accessing n8n internals.

**Benefits:**
- Code in one workflow cannot affect other workflows or the main n8n UI
- Worker processes can be restarted if a code node causes a hang or memory leak
- Restrict which modules/packages Code nodes can import (allowlist Node.js builtins, Python packages)
- Filesystem and network access can be restricted at the container level
- Failed workers don't require restart of main n8n instance

**Implementation:**
- Deploy task runner containers alongside n8n main instance
- Configure n8n: `N8N_RUNNERS_ENABLED=true` and `N8N_RUNNERS_MODE=external`
- Task runners connect back to n8n via authentication token: `N8N_RUNNERS_AUTH_TOKEN=<token>`
- Set module allowlists to prevent imports: `NODE_FUNCTION_ALLOW_BUILTIN=fs,path,crypto`
- Run runners as non-root, read-only filesystem where possible

**Monitoring:**
- Alert if runner processes become unhealthy or disappear
- Monitor Code node execution times; timeout lingering processes
links:
- text: n8n External Task Runners (Enterprise)
  url: https://docs.n8n.io/hosting/configuration/task-runners/
- text: n8n Hardening Task Runners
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
```Use PostgreSQL (version 13+) as the backing database for production n8n deployments. SQLite is suitable only for development and testing; it does not support queue mode, multiple instances, or high concurrency.```

**Why PostgreSQL:**
- Supports queue mode (required for scalability and reliability)
- Handles concurrent executions reliably
- Supports connection pooling and SSL/TLS connections
- Backup and recovery mechanisms robust enough for production
- Audit logging and point-in-time recovery available

**Production Setup:**
- Use managed PostgreSQL (AWS RDS, Azure Database for PostgreSQL, Google Cloud SQL) for simplicity
- Enable automatic backups and point-in-time recovery (PITR)
- Enforce SSL/TLS for database connections
- Use strong, randomly-generated passwords (20+ characters)
- Restrict database access to n8n instances only (security groups, firewall rules)
- Enable database encryption at rest (EBS encryption, TDE)
- Monitor database performance and set up alerts for query latency, disk space

**Configuration:**
- `DB_TYPE=postgresdb`
- `DB_HOST=postgres.rds.amazonaws.com`
- `DB_PORT=5432`
- `DB_NAME=n8n_prod`
- `DB_USER=n8n_app`
- `DB_PASSWORD_FILE=/run/secrets/db_password`
- `DB_SSL_MODE=require`
links:
- text: n8n Supported Databases
  url: https://docs.n8n.io/hosting/configuration/supported-databases-settings/
- text: PostgreSQL High Availability and Backup
  url: https://www.postgresql.org/docs/current/backup.html
- text: AWS RDS PostgreSQL Best Practices
  url: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html

---
id: te6
title: Queue Mode for Scalability and Reliability
category: Technical Enforcement
themes:
- Reliability
- Cost Control
level: Advanced
notes: |
Enable queue mode to separate n8n's webhook/trigger ingestion from workflow execution. This prevents single heavy workflows from blocking the UI or other workflows, improves scalability, and enables per-project resource isolation.

**Architecture:**
- **Main instance(s):** Receive webhooks, manage UI, store triggers and schedules
- **Worker instances:** Dequeue and execute workflows from Redis
- **Redis:** Shared message broker; must be highly available (Sentinel or Cluster)
- **PostgreSQL:** Database shared by main and workers

**Benefits:**
- A runaway loop in one workflow doesn't block the entire platform
- Scale workers independently based on queue depth
- Can run separate worker pools for different risk profiles (dev workers vs. prod workers)
- Fair scheduling: all workflows get CPU time; no starvation
- Better error isolation and fault tolerance

**Configuration:**
- Main instance: `N8N_EXECUTIONS_MODE=queue`
- Worker instances: `EXECUTIONS_MODE=queue` + `QUEUE_CONCURRENCY=10` (adjust per worker capacity)
- Redis: `QUEUE_BULL_REDIS_HOST=redis.example.com` + `QUEUE_BULL_REDIS_PASSWORD=<strong-password>`
- All instances share: `N8N_ENCRYPTION_KEY`, database credentials

**Monitoring:**
- Alert if Redis becomes unavailable (queue stops processing)
- Track queue depth; scale workers if > 1000 pending jobs
- Monitor worker CPU/memory; restart if health check fails
links:
- text: n8n Queue Mode Configuration
  url: https://docs.n8n.io/hosting/scaling/queue-mode/
- text: Redis High Availability
  url: https://redis.io/docs/management/sentinel/

---
id: te7
title: Reverse Proxy with Rate Limiting and TLS Termination
category: Technical Enforcement
themes:
- Security
- Reliability
level: Intermediate
notes: |
Deploy n8n behind a reverse proxy (Nginx, Traefik, Caddy, HAProxy) to handle TLS termination, rate limiting, and traffic filtering. 

The proxy is the first line of defense against DDoS, brute force, and malformed requests.

# Key Proxy Functions:
- **TLS Termination:** Handle HTTPS/SSL certificates; forward HTTP to n8n internally
- **Rate Limiting:** Limit requests per IP or per user to prevent brute force and DDoS
- **Request Filtering:** Block suspicious requests (SQL injection patterns, malformed headers)
- **Load Balancing:** Distribute traffic across multiple n8n instances
- **Access Control:** Restrict admin UI to internal IPs or VPN ranges

**Nginx Example Configuration:**
