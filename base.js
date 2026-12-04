export class ProviderNotConfiguredError extends Error {
  constructor(provider, message = 'Official API access has not been configured.') {
    super(message); this.name = 'ProviderNotConfiguredError'; this.provider = provider;
  }
}

export class CourierProvider {
  constructor(name, officialUrl) { this.name = name; this.officialUrl = officialUrl; }
  async track(_consignment) { throw new ProviderNotConfiguredError(this.name); }
  async checkServiceability(_pickupPincode, _deliveryPincode) { throw new ProviderNotConfiguredError(this.name); }
}
