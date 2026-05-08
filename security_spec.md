# Security Specification - Archiview

## Data Invariants
1. Users can only access projects they are members of.
2. Only admins can create/update projects, phases, attachments, and payments.
3. Every write must be validated against its entity schema.
4. User profiles are restricted to the owner for write.

## Dirty Dozen Payloads (Rejected)
1. Unauthorized project read.
2. Unauthorized phase creation.
3. Overwriting project owner.
4. Changing payment status as a client.
5. Injecting shadow fields in project.
6. Spoofing admin status via client-side claims.
7. Deleting project as a viewer.
8. Listing projects without being a member.
9. Modifying timestamps as a client.
10. Attaching malicious URL strings.
11. Reading another user's private folder.
12. Bulk reading projects without member filter.
