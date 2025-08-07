// Sample Items
const items = [
  {
    id: "item1",
    itemName: "Butter Roti",
    rate: 20,
    taxes: [
      {
        name: "Service Charge",
        rate: 10,
        isInPercent: "Y"
      }
    ],
    category: {
      categoryId: "C2"
    }
  },
  {
    id: "item2",
    itemName: "Paneer Butter Masala",
    rate: 150,
    taxes: [
      {
        name: "GST",
        rate: 5,
        isInPercent: "Y"
      },
      {
        name: "Service Charge",
        rate: 10,
        isInPercent: "Y"
      }
    ],
    category: {
      categoryId: "C1"
    }
  }
];

// Sample Categories
const categories = [
  {
    id: "C1",
    categoryName: "Platters",
    superCategory: {
      superCategoryName: "South Indian",
      id: "SC1"
    }
  },
  {
    id: "C2",
    categoryName: "Breads",
    superCategory: {
      superCategoryName: "North Indian",
      id: "SC2"
    }
  }
];

// Sample Bill
const bill = {
  id: "B1",
  billNumber: 1,
  opentime: "06 Nov 2020 14:19",
  customerName: "CodeQuotient",
  billItems: [
    {
      id: "item2",
      quantity: 3,
      discount: {
        rate: 10,
        isInPercent: "Y"
      }
    },
    {
      id: "item1",
      quantity: 5,
      discount: {
        rate: 5,
        isInPercent: "N"
      }
    }
  ]
};

// Task 1- Return bill with item names only
function getBillWithItemNames(bill, items) {
  const itemMap = new Map(items.map(item => [item.id, item]));

  const billItems = bill.billItems.map(billItem => {
    const item = itemMap.get(billItem.id);
    return {
      id: billItem.id,
      name: item ? item.itemName : "",
      quantity: billItem.quantity
    };
  });

  return {
    id: bill.id,
    billNumber: bill.billNumber,
    opentime: bill.opentime,
    customerName: bill.customerName,
    billItems
  };
}

// Task 2- Return detailed bill with taxes, discounts, amounts, categories
function getDetailedBill(bill, items, categories) {
  const itemMap = new Map(items.map(item => [item.id, item]));
  const categoryMap = new Map(categories.map(cat => [cat.id, cat]));

  let totalAmount = 0;

  const billItems = bill.billItems.map(billItem => {
    const item = itemMap.get(billItem.id);
    const baseRate = item?.rate || 0;
    const quantity = billItem.quantity;
    const discount = billItem.discount || { rate: 0, isInPercent: "N" };
    const taxes = item?.taxes || [];

    // base amount
    let amount = baseRate * quantity;

    // Applying discount
    if (discount.isInPercent === 'Y') {
      amount -= (amount * discount.rate) / 100;
    } else {
      amount -= discount.rate;
    }

    // Applying taxes
    taxes.forEach(tax => {
      if (tax.isInPercent === 'Y') {
        amount += (amount * tax.rate) / 100;
      } else {
        amount += tax.rate;
      }
    });

    totalAmount += amount;

    const categoryId = item?.category?.categoryId;
    const category = categoryMap.get(categoryId);

    return {
      id: billItem.id,
      name: item?.itemName || "",
      quantity,
      discount,
      taxes,
      amount: Number(amount.toFixed(2)),
      superCategoryName: category?.superCategory?.superCategoryName || "",
      categoryName: category?.categoryName || ""
    };
  });

  return {
    id: bill.id,
    billNumber: bill.billNumber,
    opentime: bill.opentime,
    customerName: bill.customerName,
    billItems,
    "Total Amount": Number(totalAmount.toFixed(2))
  };
}

// log outputs for both tasks
console.log("------ Task 1 Output ------");
console.log(JSON.stringify(getBillWithItemNames(bill, items), null, 2));

console.log("------ Task 2 Output ------");
console.log(JSON.stringify(getDetailedBill(bill, items, categories), null, 2));
