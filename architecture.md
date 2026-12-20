# RescueLink Relay — architecture notes

## MVP flow
Reporter / Control Room -> Incident record -> Ambulance Team updates -> Receiving Hospital acknowledgement -> Handover checklist -> Event timeline.

## Prototype implementation
- Single React application.
- Four role views.
- One shared incident state in the browser.
- localStorage persistence.
- Manual status updates.
- Timestamped event history.

## Production evolution
1. Replace localStorage with authenticated API and PostgreSQL.
2. Add organization and role access controls.
3. Add signed, time-limited QR/link access.
4. Add integration adapters for participating ambulance and hospital systems.
5. Add offline capture and retry queue for poor connectivity.
6. Add audit logs, monitoring, encryption and retention controls.
7. Complete privacy, clinical governance, cybersecurity and legal review before any live use.

## Safety boundary
The software is not a substitute for emergency calling, dispatch, medical triage, clinical judgement or hospital admission systems.
