import { CourierProvider, ProviderNotConfiguredError } from './base.js';

/**
 * TPC adapter boundary. TPC's public website advertises web-based tracking,
 * but this project intentionally does not guess a tracking SOAP/REST method.
 * Obtain the approved tracking + serviceability WSDL/API contract from TPC,
 * then implement the documented operation here.
 */
export class TpcProvider extends CourierProvider {
  constructor() { super('The Professional Couriers', 'https://www.tpcindia.com/'); }
  async track(consignment) {
    if (!process.env.TPC_TRACKING_ENDPOINT || !process.env.TPC_API_KEY) {
      throw new ProviderNotConfiguredError('TPC', 'TPC tracking API credentials and approved endpoint are not configured.');
    }
    // Implement only against TPC's supplied API/WSDL specification.
    // Keep credentials server-side; never expose them to the React client.
    throw new ProviderNotConfiguredError('TPC', 'TPC credentials are present, but the approved tracking operation/response mapping must be implemented from TPC documentation.');
  }
  async checkServiceability(pickupPincode, deliveryPincode) {
    if (!process.env.TPC_SERVICEABILITY_ENDPOINT || !process.env.TPC_API_KEY) {
      throw new ProviderNotConfiguredError('TPC', 'TPC pincode serviceability API access is not configured.');
    }
    throw new ProviderNotConfiguredError('TPC', 'TPC serviceability operation must be implemented from the approved API specification.');
  }
}
