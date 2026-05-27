export type InventoryItem = {
  id: string;
  itemNumber: string;
  description: string;
  asin: string | number;
  supplier: string;
  orderedQty: number;
  receivedQty: number;
  shippedQty: number;
  remainingQty: number;
  status: string;
  notes: string;
  incomingTracking: string[];
};

export const inventoryData: InventoryItem[] = [
  {
    "id": "15228",
    "itemNumber": "15228",
    "description": "",
    "asin": "B000I7FGHW",
    "supplier": "Atlanta Grill Company",
    "orderedQty": 10,
    "receivedQty": 0,
    "shippedQty": 9,
    "remainingQty": 0,
    "status": "Awaiting Arrival",
    "notes": "7 damaged / 3 returned\n10/29-3, 11/17-3, 11/19-1",
    "incomingTracking": [
      "delivery"
    ]
  },
  {
    "id": "15230",
    "itemNumber": "15230",
    "description": "",
    "asin": "B003G65YQ0",
    "supplier": "Atlanta Grill Company",
    "orderedQty": 26,
    "receivedQty": 0,
    "shippedQty": 29,
    "remainingQty": 0,
    "status": "Shipped",
    "notes": "2 damaged / 0 returned\n10/31-3, 11/3-6, 11/13-3, 11/17-3, 11/20-3. 11/21-3. 11/26/-1, 12-4-4",
    "incomingTracking": [
      "delivery\n1z048e440322172378\n1z048e440329017782"
    ]
  },
  {
    "id": "15231",
    "itemNumber": "15231",
    "description": "",
    "asin": "B000AO4SFY",
    "supplier": "Atlanta Grill Company",
    "orderedQty": 32,
    "receivedQty": 0,
    "shippedQty": 31,
    "remainingQty": 0,
    "status": "Awaiting Arrival",
    "notes": "16 damaged / 3 returned\n10/29-4. 10/31-3, 11/3-3, 11/13-3. 11/17-3, 11/19-3, 11/20-3, 11/26-3, 12/4-2",
    "incomingTracking": [
      "delivery\n1z048e440308455116\n1z048e440337374944\n1z048e440324794952"
    ]
  },
  {
    "id": "15232",
    "itemNumber": "15232",
    "description": "",
    "asin": "B0D9WPBYRK",
    "supplier": "Atlanta Grill Company",
    "orderedQty": 20,
    "receivedQty": 0,
    "shippedQty": 20,
    "remainingQty": 0,
    "status": "Shipped",
    "notes": "3 damaged / 3 returned\n10/29-4. 11/3-3, 11/13-3, 11/19-3, 11/20-3, 11/21-3",
    "incomingTracking": [
      "delivery\n1z048e440324794952"
    ]
  }
];

export const summaryData = {
  "totalOrdered": 88,
  "totalReceived": 0,
  "totalShipped": 89,
  "remainingInHouse": 0,
  "onHold": 2,
  "needsAttention": 4
};

export const activityFeed = [
  {
    "id": 1,
    "action": "Received 20 units",
    "item": "Betsey Johnson Pencil Hinged Bangle",
    "time": "2 hours ago"
  },
  {
    "id": 2,
    "action": "Shipped 10 units to FBA",
    "item": "Mac Studio Fix Fluid Spf 15",
    "time": "4 hours ago"
  },
  {
    "id": 3,
    "action": "Flagged mismatch (Expected 10, got 4)",
    "item": "Burts Lip Crayon Carolina",
    "time": "5 hours ago"
  }
];
