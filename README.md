# RescueLink Relay

**One incident. One shared record. A connected emergency response.**

RescueLink Relay is a hackathon MVP demonstrating a shared digital incident record across three simulated roles: Control Room, Ambulance Team and Receiving Hospital. It focuses on structured information handover and an auditable timeline.

## Important scope and safety statement

This is a prototype using fictional sample records. It does **not** contact 112, 108, police, ambulance operators or hospitals. It does not dispatch vehicles, provide live GPS, diagnose patients, recommend treatment or verify clinical information. Do not enter real patient-identifiable or medical information.

The product is intended as a complementary interoperability/handover layer, not a replacement for India's existing emergency response systems.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

## Demo walkthrough

1. Open **Control Room** and create an incident with a fictional road location, incident type, victim count and scene notes.
2. Select **Ambulance Team**. Acknowledge assignment, mark en route, on scene and transport started.
3. Select **Receiving Hospital**. Review the incident summary, mark the facility ready (simulated) and acknowledge receipt.
4. Select **Handover Record**. Complete the information checklist and mark the handover complete.
5. Review the timestamped incident timeline.

All role views operate on the same browser-stored incident record. The MVP uses `localStorage`; it is not multi-user real-time collaboration across devices.

## Architecture

- React + Vite + TypeScript-ready frontend structure (the MVP UI is JavaScript JSX for speed).
- `localStorage` persistence for a no-credentials demonstration.
- Role-based screens implemented as views over one incident record.
- Deterministic status transitions and a timestamped event trail.
- No external paid API dependency.

## Suggested production architecture

- Backend: Node.js/NestJS or FastAPI.
- Database: PostgreSQL with row-level access policies.
- Identity: verified organization accounts and role-based access control.
- Interoperability: documented REST APIs/webhooks and adapters for participating ambulance/hospital systems.
- Security: encryption in transit and at rest, audit logs, least-privilege access, retention controls, incident response plan and privacy/legal review.
- Resilience: offline-safe capture, retry queues, idempotency keys, monitoring and tested uptime.
- QR access: short-lived, signed, revocable links; never expose an unrestricted patient record through a static QR code.

## Data model (proposed)

- `Incident`: id, created_at, location_text, coordinates, incident_type, reported_victim_count, scene_hazards, status.
- `Assignment`: incident_id, organization_id, ambulance_reference, assigned_at, acknowledged_at.
- `Event`: incident_id, actor_role, actor_id, event_type, event_time, note.
- `FacilityHandover`: incident_id, facility_id, notified_at, acknowledged_at, readiness_status, handover_completed_at.
- `AccessLog`: incident_id, actor_id, action, timestamp.

## Evaluation metrics for a controlled pilot

- Handover field completeness.
- Time from incident creation to ambulance acknowledgement.
- Time from ambulance arrival to facility acknowledgement.
- Share of incidents with sender and receiver acknowledgement.
- Duplicate data entry and clarification requests reported by operators.

These are evaluation metrics, not results claimed by the prototype.

## Evidence and references

1. MoRTH, *Road Accidents in India 2023*: https://morth.gov.in/backend/documents/uploaded/Road-Accident-in-India-2023-Publications.pdf
2. MoRTH, *Guidelines for Cashless Treatment of Road Accident Victims*, 4 June 2025: https://morth.gov.in/sites/default/files/notifications_document/2-Re-SO-2489%28E%29%20dated%204th%20June%2C%202025%28Guidelines%29-1_0.pdf
3. *Operational Guidelines for National Ambulance Services, 2026*: https://www.nhsrcindia.org/sites/default/files/2026-09/Operational%20Guidelines%20for%20National%20Ambulance%20Services.pdf
4. Ministry of Home Affairs, ERSS 112: https://www.mha.gov.in/index.php/nirbhayaerss-section
5. PIB, launch of NAS Operational Guidelines, 29 June 2026: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2279073&lang=2&reg=48

## Team / ownership

Add the registered applicant/team details and repository URL before final submission.
