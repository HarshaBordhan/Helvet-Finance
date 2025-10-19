import { useState } from "react";
import { PhoneInput } from "react-international-phone";

const Phone = () => {
  const [phone, setPhone] = useState("");

  return (
    <div>
      <PhoneInput
        defaultCountry="ch"
        value={phone}
        onChange={(phone) => setPhone(phone)}
      />
    </div>
  );
};
