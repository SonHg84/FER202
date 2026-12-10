import { useState } from "react";

const RadioList = () => {
  const PAYMENT_METHODS = [
    { id: "cod", label: "Thanh toán khi nhận hàng (COD)" },
    { id: "banking", label: "Chuyển khoản ngân hàng" },
    { id: "momo", label: "Ví điện tử MoMo" },
  ];

  const [selectionMethod, setSelectionMethod] = useState("cod");

  return (
    <>
      <h4>Chon phuong thuc thanh toan</h4>
      {PAYMENT_METHODS.map((payment) => (
        <label
          key={payment.id}
          style={{ display: "block", marginBottom: "8px" }}
        >
          <input
            type="radio"
            name="paymentMethod"
            value={payment.id}
            checked={selectionMethod === payment.id}
            onChange={(e) => setSelectionMethod(e.target.value)}
          />
          {' '}{payment.label}
        </label>
      ))}
      <p>
        <strong>Da chon: </strong>
        {selectionMethod}
      </p>
    </>
  );
};

export default RadioList;
