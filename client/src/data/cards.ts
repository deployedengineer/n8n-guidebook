export interface CardLink {
  text: string;
  url: string;
}

export interface Card {
  id: string;
  title: string;
  category: string;
  themes: string[];
  notes: string;
  links?: CardLink[];
}

export const cards: Card[] = [
  {
    id: "p1",
    title: "Enforce MFAzzz for admins",
    category: "Policies & Best Practice",
    themes: ["Security"],
    notes: `Require multi-factor authentication for all administrative accounts to prevent unauthorized access and reduce credential compromise risks.

**Key Points:**
- Reduces brute force attack success rate by 99.9%
- Essential for privileged account management
- Compliance requirement for most standards`,
    links: [
      { text: "Azure AD MFA Setup Guide", url: "https://learn.microsoft.com/en-us/azure/active-directory/authentication/howto-mfa-getstarted" },
      { text: "AWS IAM MFA Documentation", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html" }
    ]
  },
  {
    id: "te1",
    title: "WAF Rate Limiting Configuration",
    category: "Technical Enforcement",
    themes: ["Security", "Reliability"],
    notes: `Configure Web Application Firewall to enforce rate limits on API endpoints, protecting against DDoS and brute force attacks.

**Implementation Details:**
- Set thresholds per IP address
- Implement exponential backoff for retries
- Monitor for false positives`,
    links: [
      { text: "CloudFront Rate-Based Rules", url: "https://docs.aws.amazon.com/waf/latest/developerguide/rate-based-rule-managing.html" }
    ]
  },
  {
    id: "ue1",
    title: "Password Manager Adoption",
    category: "User Education",
    themes: ["Security"],
    notes: `Train employees on using enterprise password managers to generate and securely store complex credentials.

Benefits include reduced password reuse, improved compliance, and faster incident response during credential breaches.`,
    links: [
      { text: "1Password Enterprise Guide", url: "https://support.1password.com/enterprise/" },
      { text: "Bitwarden Deployment Docs", url: "https://bitwarden.com/help/article/deploy/" }
    ]
  },
  {
    id: "p2",
    title: "Infrastructure as Code Policy",
    category: "Policies & Best Practice",
    themes: ["Cost Control", "Reliability"],
    notes: `Establish policy requiring all infrastructure changes to be versioned in Git and peer-reviewed before deployment. Reduces configuration drift and improves auditability.`,
    links: [
      { text: "Terraform Best Practices", url: "https://www.terraform.io/docs/language/index.html" }
    ]
  },
  {
    id: "te2",
    title: "Auto-scaling Policy Tuning",
    category: "Technical Enforcement",
    themes: ["Reliability", "Cost Control"],
    notes: `Configure auto-scaling policies to maintain performance during traffic spikes while optimizing for cost during off-peak hours.

- CPU threshold: 70% scale up, 30% scale down
- Scale-up cooldown: 2 minutes
- Scale-down cooldown: 10 minutes`,
    links: [
      { text: "AWS Auto Scaling Configuration", url: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scale-based-on-cpu.html" }
    ]
  },
  {
    id: "ue2",
    title: "Cloud Security Fundamentals",
    category: "User Education",
    themes: ["Security", "Reliability"],
    notes: `Interactive training module covering cloud security principles, shared responsibility model, and common vulnerabilities.`,
    links: [
      { text: "Cloud Security Alliance Training", url: "https://cloudsecurityalliance.org/" }
    ]
  },
  {
    id: "p3",
    title: "Zero Trust Architecture",
    category: "Policies & Best Practice",
    themes: ["Security"],
    notes: `Adopt zero trust security model: never trust, always verify. All access requests must be authenticated and authorized regardless of origin.`,
    links: [
      { text: "NIST Zero Trust Architecture", url: "https://www.nist.gov/publications/zero-trust-architecture" }
    ]
  },
  {
    id: "te3",
    title: "Certificate Pinning Implementation",
    category: "Technical Enforcement",
    themes: ["Security"],
    notes: `Implement certificate pinning in mobile applications to prevent man-in-the-middle attacks and ensure secure API communication.`,
    links: [
      { text: "OWASP Certificate Pinning Guide", url: "https://owasp.org/www-community/pinning" }
    ]
  },
  {
    id: "ue3",
    title: "Incident Response Simulation",
    category: "User Education",
    themes: ["Security", "Reliability"],
    notes: `Quarterly tabletop exercises simulating security incidents to improve team coordination, communication, and response procedures.`,
    links: [
      { text: "SANS Incident Response Training", url: "https://www.sans.org/cyber-aces/" }
    ]
  },
  {
    id: "p4",
    title: "Cost Optimization Framework",
    category: "Policies & Best Practice",
    themes: ["Cost Control"],
    notes: `Establish cost governance policies including chargeback, reservation purchasing, and regular spending reviews to optimize cloud ROI.`,
    links: [
      { text: "FinOps Foundation Best Practices", url: "https://www.finops.org/" }
    ]
  }
];

export const CATEGORIES = ['Policies & Best Practice', 'Technical Enforcement', 'User Education'];
export const THEMES = ['Security', 'Reliability', 'Cost Control'];
