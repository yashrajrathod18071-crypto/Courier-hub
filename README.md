# CourierHub

React + Node/Express starter for a two-carrier tracking portal.

## Included
- Responsive CourierHub frontend with shipment tracking and pickup/delivery pincode forms.
- Backend endpoints: `POST /api/track`, `POST /api/serviceability`, `GET /api/health`.
- Separate TPC and Shree Nandan provider adapters.
- Input validation, Helmet security headers, CORS allow-list and API rate limiting.
- Explicit `integration_pending` responses rather than fabricated tracking or serviceability data.

## Run locally
Requires Node.js 20+.

```bash
npm install
cp .env.example .env
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:4000/api/health

## Important integration status
The user-facing forms and backend integration boundaries are implemented. Live courier data is **not enabled** until each carrier supplies written API authorization, endpoint/WSDL documentation, credentials, test access and the response schema. Do not scrape the carrier sites or guess API method names.

### TPC
TPC's public site describes web-based consignment tracking. A public developer tracking contract and serviceability operation have not been confirmed here. A published ASMX service address is not proof that it exposes tracking operations. Request the current WSDL and the approved tracking and pincode-serviceability methods from TPC.

### Shree Nandan
Its public site offers customer shipment tracking, but a public official developer API contract was not confirmed. Request API authorization and docs from Shree Nandan.

## API request shapes

`POST /api/track`
```json
{"courier":"TPC","consignment":"RKT10668818"}
```

`POST /api/serviceability`
```json
{"pickupPincode":"380015","deliveryPincode":"395003"}
```

Provider adapters must normalize successful carrier responses to a stable shape, for example:
```json
{
  "consignment":"RKT10668818",
  "status":"IN_TRANSIT",
  "lastUpdated":"2026-01-01T10:30:00+05:30",
  "events":[{"timestamp":"2026-01-01T10:30:00+05:30","location":"Hub","description":"Shipment forwarded"}]
}
```

Pincode serviceability should return `available: true|false`, plus service name, estimated delivery only if the carrier supplies it, and any restrictions. Never infer serviceability from a generic postal pincode directory.

## Production checklist
1. Obtain written API approval from both courier partners.
2. Get sandbox and production credentials, WSDL/OpenAPI docs, rate limits and allowed use cases.
3. Implement the documented request and response mapping in `server/src/providers/tpc.js` and `nandan.js`.
4. Add authentication, request timeouts, retries with backoff, structured logs and cache policy agreed with the carriers.
5. Store secrets in deployment environment variables or a secret manager.
6. Test invalid numbers, no-record responses, delayed scans, delivered/RTO/exception states, API timeouts and serviceability false positives.
7. Deploy frontend and backend over HTTPS; configure `CLIENT_ORIGIN` to the production domain.

Courier official websites:
- https://www.tpcindia.com/
- https://shreenandancourier.com/
