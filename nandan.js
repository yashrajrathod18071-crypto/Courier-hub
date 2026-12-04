import { CourierProvider, ProviderNotConfiguredError } from './base.js';

/** Shree Nandan adapter. No public official developer API contract was
 * confirmed in the reviewed public materials. Request written API access. */
export class NandanProvider extends CourierProvider {
  constructor() { super('Shree Nandan Courier', 'https://shreenandancourier.com/'); }
  async track(_consignment) {
    if (!process.env.NANDAN_TRACKING_ENDPOINT || !process.env.NANDAN_API_KEY)
      throw new ProviderNotConfiguredError('NANDAN', 'Shree Nandan tracking API access is not configured.');
    throw new ProviderNotConfiguredError('NANDAN', 'Implement the approved Shree Nandan tracking operation using its supplied API documentation.');
  }
  async checkServiceability(_pickupPincode, _deliveryPincode) {
    if (!process.env.NANDAN_SERVICEABILITY_ENDPOINT || !process.env.NANDAN_API_KEY)
      throw new ProviderNotConfiguredError('NANDAN', 'Shree Nandan pincode serviceability API access is not configured.');
    throw new ProviderNotConfiguredError('NANDAN', 'Implement the approved Shree Nandan serviceability operation using its supplied API documentation.');
  }
}
