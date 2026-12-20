# Road to CISSP school workspace recommendation

**Status** — Proposal for review. The school features described here are recommendations for a first institutional pilot.

## Recommended account structure

Give each school its own workspace and subscription. Staff and students have individual sign-ins. The school grants each student temporary access through a class enrollment with a start date and an end date.

| Role | Access |
| --- | --- |
| School admin | Manage staff roles, term dates, seat allocation, all class rosters and school-wide reports. Designate at least two named admins for continuity. |
| Instructor | Create and manage assigned classes, invite or remove students, and view and export progress for those classes. |
| Student | Access assigned courses and labs during active enrollment and view their own school progress. |

## How a semester pilot would work

1. Road to CISSP provisions the school workspace, sets the licensed seat limit and invites the school’s designated admins.
2. The school approves a sign-in provider, such as Google Workspace for Education or Microsoft Entra. Start with the provider the pilot school already uses.
3. An instructor creates a class, sets the dates and adds students via individual invitations or a CSV roster. Each student uses their own school identity. Access requires an approved roster entry for that workspace and a verified sign-in through the school’s configured provider.
4. During the term, instructors can add or remove learners within their assigned classes. School admins can revoke a learner’s access immediately across the workspace.
5. When the last active enrollment ends, the learner loses access to that school’s materials and school-funded labs. The seat becomes available for another learner. Authorized staff can export school progress during the agreed retention period.

For the pilot, license a fixed number of simultaneously active learners. Count each learner once per school even if they take several classes. Renewing or extending a class extends only the enrollments the school approves.

## Security and student records

- **School boundaries.** Apply school and class permissions on the server to content access, lab launches, reporting and exports. A school sees only activity recorded within its workspace. Keep personal learning history and school learning history independently scoped.
- **Staff access.** Require MFA for school staff. Log staff role changes, enrollment changes, access revocations and report exports. Enforce revoked or expired access for existing sessions as well as new sign-ins.
- **Student identity.** Bind each approved enrollment to the provider’s stable user identifier after verifying the intended school account. Use email for invitations or verified roster matching where needed. Email domain alone does not grant access.
- **Student data.** Collect the minimum identity, enrollment and progress data needed for the pilot. Agree with the school on export formats, retention periods, deletion, who responds to school requests and which vendors handle student information. Keep the AI tutor disabled for school learners until the school separately approves its use and data handling.

## What to confirm with the school before signing

| Topic | Decision for the pilot |
| --- | --- |
| License | Confirm seat limit, term dates, included courses and lab access. |
| Login and enrollment | Confirm the sign-in provider, staff MFA, approved identity fields and who owns the roster. |
| Reporting | Agree on instructor and admin visibility, the pilot’s success measures and the end-of-term export. |
| Data and support | Agree on student-data terms, retention and deletion, accessibility review, and named contacts for support and incidents. |
| LMS | Confirm whether direct launch from the school’s learning management system is required for the pilot. |

## If the school requires LMS integration

Use LTI 1.3 for authenticated launch from the school’s LMS. Add the LTI Advantage Names and Role Provisioning service for roster and role access or Assignment and Grade Services for grade passback when required. Confirm the school’s LMS and required features before committing to a delivery date. [1EdTech LTI overview](https://www.1edtech.org/standards/lti)

For a first cohort that can launch directly from Road to CISSP, school sign-in and roster invitations are the recommended starting point.
