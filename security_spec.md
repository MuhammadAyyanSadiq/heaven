# Kiyani Cambridge Academy — Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Identity Ownership**: Every document in `/users/{userId}` and `/users/{userId}/attempts/{paperId}` must have `ownerId == request.auth.uid == userId` and `request.auth.token.email_verified == true`.
2. **Master Gate Relational Sync**: Every access to `/users/{userId}/attempts/{paperId}` verifies the parent `/users/{userId}` document exists and is owned by `request.auth.uid`.
3. **Immutable Audit Fields**: `ownerId`, `paperId`, and `createdAt` cannot be modified after creation. `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
4. **Volumetric & Schema Guarding**: All strings, maps, and arrays have strict `.size()` bounds; unknown ghost keys are rejected via `.keys().hasAll(...) && .keys().hasOnly(...)` and `affectedKeys().hasOnly(...)`.
5. **PII Isolation**: User documents contain `email`, so `get` and `list` are restricted strictly to `isOwner(userId)` with no blanket signed-in reads.

## 2. The "Dirty Dozen" Adversarial Payloads
All 12 payloads below MUST evaluate to `PERMISSION_DENIED`:

1. **Unauthenticated Profile Read/Write**: `request.auth == null` reading or writing `/users/uidA`.
2. **Unverified Email Spoof**: `request.auth.uid == 'uidA'`, `request.auth.token.email_verified == false` creating `/users/uidA`.
3. **Cross-User Profile Read (PII Leak)**: `request.auth.uid == 'uidB'` calling `get` on `/users/uidA`.
4. **Blanket User List Scraping**: `request.auth.uid == 'uidB'` calling `list` on `/users` without owner constraint.
5. **Identity Spoofing on Create**: `request.auth.uid == 'uidA'` creating `/users/uidA` with `ownerId: 'uidB'`.
6. **Ghost / Shadow Field Injection**: `request.auth.uid == 'uidA'` creating or updating `/users/uidA` with `{ ..., isAdmin: true }`.
7. **Timestamp Forgery**: `request.auth.uid == 'uidA'` creating `/users/uidA` with client-supplied `createdAt: Timestamp(2020-01-01)`.
8. **Immutable Field Mutation**: `request.auth.uid == 'uidA'` updating `/users/uidA` to change `createdAt` or `ownerId`.
9. **Path ID Poisoning**: `request.auth.uid == 'uidA'` writing `/users/uidA/attempts/bad$id!with*chars` or >128 chars.
10. **Array Exhaustion (Denial of Wallet)**: `request.auth.uid == 'uidA'` updating `/users/uidA` with `targetSubjects` of 50 elements (> 30 max) or non-string first item `[123]`.
11. **Value Poisoning on Attempt Update**: `request.auth.uid == 'uidA'` updating `/users/uidA/attempts/paper1` with `preferredMode: 'hacked'` or `answers` exceeding 250 keys.
12. **Orphaned Attempt Write**: `request.auth.uid == 'uidA'` creating `/users/uidA/attempts/paper1` when parent `/users/uidA` does not exist.
