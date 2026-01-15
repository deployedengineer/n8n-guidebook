---
id: p1
title: Enforce MFAzzz for admins
category: Policies & Best Practice
themes:
  - Security
notes: |
  Require multi-factor authentication for all administrative accounts to prevent unauthorized access and reduce credential compromise risks.

  **Key Points:**
  - Reduces brute force attack success rate by 99.9%
  - Essential for privileged account management
  - Compliance requirement for most standards
links:
  - text: Azure AD MFA Setup Guide
    url: https://learn.microsoft.com/en-us/azure/active-directory/authentication/howto-mfa-getstarted
  - text: AWS IAM MFA Documentation
    url: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
---
id: te1
title: WAF Rate Limiting Configuration
category: Technical Enforcement
themes:
  - Security
  - Reliability
notes: |
  Configure Web Application Firewall to enforce rate limits on API endpoints, protecting against DDoS and brute force attacks.

  **Implementation Details:**
  - Set thresholds per IP address
  - Implement exponential backoff for retries
  - Monitor for false positives
links:
  - text: CloudFront Rate-Based Rules
    url: https://docs.aws.amazon.com/waf/latest/developerguide/rate-based-rule-managing.html
---
    id: ue1 title: Password Manager Adoption category: User Education themes:

        Security notes: | Train employees on using enterprise password managers to generate and securely store complex credentials.

    Benefits include reduced password reuse, improved compliance, and faster incident response during credential breaches. links:

        text: 1Password Enterprise Guide url: https://support.1password.com/enterprise/
        text: Bitwarden Deployment Docs url: https://bitwarden.com/help/article/deploy/
---