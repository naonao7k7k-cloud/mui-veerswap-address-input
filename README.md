# mui-veerswap-address-input

A lightweight Material UI (`@mui/material`) `TextField` wrapper that validates multi-chain cryptocurrency address formats offline and warns users when a network (`XRP`, `XLM`, `TON`, `ATOM`, `EOS`, `HBAR`) requires a destination tag or memo. Built by [VeerSwap](https://veerswap.com/).

## Installation

```bash
npm install mui-veerswap-address-input @mui/material react
```

## Usage

```tsx
import { useState } from 'react';
import { CryptoAddressTextField } from 'mui-veerswap-address-input';

export function PayoutField() {
  const [address, setAddress] = useState('');
  return (
    <CryptoAddressTextField
      label="XRP Recipient Address"
      network="XRP"
      value={address}
      onChange={(e) => setAddress(e.target.value)}
      fullWidth
    />
  );
}
```

## License

MIT — [VeerSwap](https://veerswap.com/)
