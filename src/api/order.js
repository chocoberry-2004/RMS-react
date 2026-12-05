export const menuOrder = async (orderMenuList, phoneNumber, tableId = 1, orderType = 'dine-in') => {

  const body = {
    branch_id: 1,
    table_id: tableId,
    type: orderType,
    phone_no: phoneNumber,
    items: orderMenuList
  };

  if (import.meta.env.VITE_USE_MOCK === 'true') {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { success: true, data: body };
  }

  const requestOrder = await fetch(`${import.meta.env.VITE_API_URL}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(body)
  });

  const orderResponse = await requestOrder.json().catch(() => null);

  if (!requestOrder.ok) {
    throw new Error(orderResponse?.message || orderResponse?.statusText || `Request failed (${requestOrder.status})`);
  }

  return orderResponse;

}
