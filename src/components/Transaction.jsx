import React from 'react'
import orders from './deets'

function Transaction() {
  return (
    <div className="mt-6 ml-10">
      {/* Header row */}
      <div className="grid grid-cols-5 border-b font-semibold pb-2">
        <div>Order Id</div>
        <div>Status</div>
        <div>Transaction Id</div>
        <div>Refund Date</div>
        <div>Order Amount</div>
      </div>

      {/* Data rows */}
      {orders.map((order, index) => (
        <div
          key={index}
          className="grid grid-cols-5 border-b py-2 text-sm"
        >
          <div>{order.orderId}</div>
          <div
            className={
              order.status === "Successful"
                ? "text-green-600"
                : order.status === "Failed"
                ? "text-red-600"
                : "text-yellow-600"
            }
          >
            {order.status}
          </div>
          <div>{order.transactionId}</div>
          <div>{order.refundDate}</div>
          <div>{order.amount}</div>
        </div>
      ))}
    </div>
  )
}

export default Transaction
