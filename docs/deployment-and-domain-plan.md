# DHANUNJAYA WORLD — Deployment and Domain Plan

**Prepared by:** B DHANUNJAYA  
**Document status:** Phase 3 planning proposal — version 1.0  
**Prepared:** 16 December 2026  
**Preparation timestamp:** 09:48 IST (04:18 UTC)  
**Brand:** DHANUNJAYA AI WORLD ❤️🌎💙

## 1. Purpose

Record the proposed domain, DNS, hosting, email-preservation, security and deployment approach for the DHANUNJAYA WORLD website and DHANUNJAYA AI WORLD project.

This is a planning document. It does not mean that DNS has been changed, hosting has been purchased, a website has been deployed, or domain ownership and email delivery have been independently verified.

## 2. Confirmed project-provided details

The project owner has provided the following details:

| Item | Provided value / preference |
| --- | --- |
| Preferred primary domain | `dhanunjayaworld.com` |
| Secondary domain | `dhanunjayaworld.in` |
| Domain registrar | GoDaddy |
| General email | `dhanunjayaworld@gmail.com` |
| Director email | `director@dhanunjayaworld.com` |
| Email status | Owner reports both addresses are working |
| Source repository | `Dhanu1biz/Dhanunjaya-AI-WORLD` |

The owner typed the domain names with an extra leading `w` in one message; this plan uses the standard domain spellings shown above. Domain registration, DNS configuration and mailbox delivery should be checked in the relevant provider accounts before launch.

## 3. Proposed domain strategy

- Use `https://dhanunjayaworld.com` as the preferred canonical website address, subject to availability and DNS/hosting verification.
- Configure `dhanunjayaworld.in` to redirect to the chosen canonical .com address after the website is live and tested.
- Select one canonical hostname, either apex (`dhanunjayaworld.com`) or `www` (`www.dhanunjayaworld.com`), and configure the other to redirect consistently.
- Use HTTPS for all public website traffic.
- Avoid maintaining two separately edited copies of the same website unless a documented business requirement emerges.

The final canonical hostname and redirect behaviour must be tested before public launch.

## 4. DNS planning

DNS records must be supplied by the selected hosting provider. Do not guess or copy record values from generic examples.

Before changing DNS:

1. Sign in to the GoDaddy account directly.
2. Confirm both domains, their renewal status and current nameserver settings.
3. Record or export the existing DNS zone records for each domain.
4. Identify the current website, email and verification records.
5. Select and configure the hosting provider.
6. Obtain the exact DNS instructions from that provider.
7. Review the proposed changes and obtain the owner's approval.
8. Apply only the required records.
9. Verify website resolution, HTTPS, redirects and email delivery.

Potential website records may include A, AAAA, CNAME or provider-specific verification records. The correct records depend on the hosting provider and its current instructions.

## 5. Email continuity — critical protection

The owner reports that both email addresses are currently working. Preserving that service is a deployment requirement.

- Do not delete, replace or modify existing MX records as part of website setup.
- Preserve existing SPF, DKIM and DMARC records.
- Preserve provider verification and mail-routing records.
- Do not assume GoDaddy is the email host simply because it is the domain registrar.
- Confirm the actual email provider and its official DNS instructions before any email-related change.
- If a DNS change is necessary, document the old and new values and obtain explicit approval.
- Test inbound and outbound email after approved DNS changes.

Website hosting and email hosting are separate services and should remain separate unless the owner explicitly approves a migration plan.

## 6. Hosting evaluation

No hosting provider has yet been selected. Evaluate options against:

- Compatibility with the approved frontend framework.
- Total cost, including renewals, bandwidth and build limits.
- HTTPS and custom-domain support.
- Deployment integration with GitHub.
- Build logs, rollback and preview deployments.
- Data location, privacy terms and security controls.
- Availability, support and portability.

A hosting recommendation must be documented with pricing and trade-offs before purchase or account configuration.

## 7. Proposed application and deployment workflow

1. Maintain source code in the GitHub repository.
2. Develop and test changes in a development environment.
3. Use pull requests or an equivalent review step for changes to the production branch.
4. Connect the selected hosting provider to the repository only after approval.
5. Use preview deployments for review.
6. Run automated checks and manual acceptance tests.
7. Obtain explicit production-release approval.
8. Deploy the approved revision.
9. Verify the live website, HTTPS, redirects and key user journeys.
10. Retain a rollback path to the last known-good deployment.

The hosting integration must use least-privilege permissions. Do not place access tokens, API keys or passwords in repository files.

## 8. Security and privacy baseline

- Enforce HTTPS and redirect HTTP traffic to HTTPS.
- Keep secrets in the hosting provider's protected environment-variable or secret-management facility.
- Enable multi-factor authentication on registrar, GitHub and hosting accounts where available.
- Use least-privilege access and review connected-app permissions.
- Protect the production branch with appropriate review and status checks.
- Keep dependencies updated and review vulnerability alerts.
- Collect only necessary personal information.
- Publish an appropriate privacy notice and terms before collecting visitor data.
- Avoid sending confidential or personal information to AI services without an approved data-handling review.
- Back up essential configuration and maintain a tested recovery procedure.

## 9. Pre-launch verification checklist

- [ ] Confirm domain registration and account access.
- [ ] Confirm the selected canonical hostname.
- [ ] Confirm hosting provider and cost approval.
- [ ] Capture existing DNS records before changes.
- [ ] Confirm email provider and preserve MX/SPF/DKIM/DMARC.
- [ ] Apply only provider-documented website DNS records after approval.
- [ ] Verify apex and www behaviour.
- [ ] Verify .in redirect to the approved .com canonical address.
- [ ] Verify HTTPS certificate and HTTP-to-HTTPS redirect.
- [ ] Test website on mobile, tablet and desktop.
- [ ] Test navigation, course information, division pages and contact links.
- [ ] Review accessibility, privacy, terms and disclaimers.
- [ ] Check for exposed secrets and confidential data.
- [ ] Confirm backup and rollback procedure.
- [ ] Obtain final owner approval before public launch.

## 10. Change control and approvals

Any changes to GoDaddy DNS, email routing, hosting purchases, GitHub repository settings, connected-app permissions or production deployment must be described to the owner before execution. Obtain explicit approval for the specific action. Report the exact changes and verification results afterwards.

This document itself does not authorise DNS edits, email migration, purchases, hosting setup or production deployment.

## 11. Open decisions

The following remain open:

- Final canonical hostname: apex or `www`.
- Hosting provider and plan.
- Whether the initial site is static or uses a backend.
- Final frontend framework and build configuration.
- Whether a contact form is required and how enquiries will be handled.
- Website analytics and cookie requirements.
- Backup and monitoring provider.

## 12. Disclaimer

This is an internal deployment planning document. It is not a domain ownership certificate, DNS audit, email-delivery test, security certification, legal opinion or confirmation of a live website.
