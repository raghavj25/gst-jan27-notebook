# Security Specification — CA Inter Notebook Cross-Device Sync

## 1. Data Invariants
1. **Strict Private Ownership:** Every document under `/users/{userId}` and `/users/{userId}/syncState/{stateId}` belongs exclusively to `request.auth.uid == userId`. No cross-user reads, lists, creates, updates, or deletes are allowed.
2. **Verified Identity:** All reads and writes require `request.auth != null` and `request.auth.token.email_verified == true`.
3. **Master Gate:** `/users/{userId}/syncState/{stateId}` requires the parent `/users/{userId}` document to exist with `ownerId == request.auth.uid`.
4. **Path Hardening:** `userId` must match `^[a-zA-Z0-9_\-]+$` (<= 128 chars). `stateId` must equal `'main'`.
5. **No Shadow Fields:** Create and update payloads enforce exact allowlisted keys via `hasAll` / `hasOnly` and `affectedKeys().hasOnly(...)`.
6. **Immutable Anchors:** `ownerId` and `createdAt` can never change after creation.
7. **Server Timestamps:** `createdAt` must equal `request.time` on create; `updatedAt` must equal `request.time` on create and update.
8. **No List Enumeration:** `allow list: if false;` on both `/users/{userId}` and `/users/{userId}/syncState/{stateId}` — clients only read/write the exact document path for their own UID.
9. **Zero PII Stored:** Email, phone, and address are intentionally omitted from Firestore.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated read** of `/users/alice/syncState/main`.
2. **Cross-user read** of `/users/alice/syncState/main` signed in as `bob`.
3. **Cross-user write** to `/users/alice/syncState/main` signed in as `bob`.
4. **Unverified email write** where `request.auth.token.email_verified == false`.
5. **Identity spoofing create** on `/users/bob/syncState/main` with `{ ownerId: "alice" }`.
6. **Shadow / ghost field injection** on create or update with `{ isAdmin: true }`.
7. **Orphan subcollection create** on `/users/bob/syncState/main` before `/users/bob` exists.
8. **Invalid stateId injection** writing to `/users/bob/syncState/arbitrary_1500_char_id`.
9. **Client-forged timestamp** setting `updatedAt` to a fake past/future timestamp instead of `request.time`.
10. **Immutable ownerId hijack** attempting to mutate `ownerId` on update.
11. **Value poisoning** setting `viewMode: "hacker"` or `checks: "not-a-map"` or `checks` with > 2000 keys.
12. **Collection list scraping** calling `getDocs(collection(db, 'users'))`.

## 3. Verification Matrix
Each invariant above is encoded in `DRAFT_firestore.rules` / `firestore.rules`, validated with `@firebase/eslint-plugin-security-rules`, and verified via the Red Team audit before deployment via `DeployRules`.
