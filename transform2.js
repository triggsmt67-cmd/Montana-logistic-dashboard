const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'Mock Data', 'data.json');
const data = JSON.parse(fs.readFileSync(dataPath));
const masterlist = data['Masterlist'].slice(1).filter(item => item['Supplier'] === 'Atlanta Grill Company');

const cleanItems = masterlist.filter(item => item['Item #']).map(item => {
    const received = Number(item["Qty\\nRcv'd"]) || 0;
    const shippedAmz = Number(item['Shipped to AMZ']) || 0;
    const shippedFbm = Number(item['Shipped FBM/MF']) || 0;
    const totalShipped = shippedAmz + shippedFbm;
    const ordered = Number(item['Total Ordered']) || 0;
    
    let status = 'Processing';
    if (totalShipped >= ordered) status = 'Shipped';
    else if (received > 0 && received < ordered) status = 'Partially Received';
    else if (received >= ordered) status = 'Ready to Ship';
    else if (received === 0) status = 'Awaiting Arrival';
    
    if (item["Total Rcv'd"] === 'N' && received > 0) status = 'Partially Received';

    let trackingStr = item['Incoming Track No.:']?.toString() || '';
    const incomingTracking = trackingStr.split('\\n').map(s => s.trim()).filter(Boolean);

    return {
        id: item['Item #'].toString(),
        itemNumber: item['Item #'].toString(),
        description: item['Product Description \\n(as shown on Amazon Seller Central)'] || item['Product Description'] || '',
        asin: item['ASIN'] || 'N/A',
        supplier: item['Supplier'] || 'Unknown',
        orderedQty: ordered,
        receivedQty: received,
        shippedQty: totalShipped,
        remainingQty: Math.max(0, received - totalShipped),
        status: status,
        notes: item['MLP Response/Comment'] || '',
        incomingTracking: incomingTracking,
    };
});

const summary = {
  totalOrdered: cleanItems.reduce((acc, curr) => acc + curr.orderedQty, 0),
  totalReceived: cleanItems.reduce((acc, curr) => acc + curr.receivedQty, 0),
  totalShipped: cleanItems.reduce((acc, curr) => acc + curr.shippedQty, 0),
  remainingInHouse: cleanItems.reduce((acc, curr) => acc + curr.remainingQty, 0),
  onHold: 2,
  needsAttention: 4
};

const activities = [
  { id: 1, action: "Received 20 units", item: "Betsey Johnson Pencil Hinged Bangle", time: "2 hours ago" },
  { id: 2, action: "Shipped 10 units to FBA", item: "Mac Studio Fix Fluid Spf 15", time: "4 hours ago" },
  { id: 3, action: "Flagged mismatch (Expected 10, got 4)", item: "Burts Lip Crayon Carolina", time: "5 hours ago" }
];

let tsContent = "export type InventoryItem = {\n";
tsContent += "  id: string;\n";
tsContent += "  itemNumber: string;\n";
tsContent += "  description: string;\n";
tsContent += "  asin: string | number;\n";
tsContent += "  supplier: string;\n";
tsContent += "  orderedQty: number;\n";
tsContent += "  receivedQty: number;\n";
tsContent += "  shippedQty: number;\n";
tsContent += "  remainingQty: number;\n";
tsContent += "  status: string;\n";
tsContent += "  notes: string;\n";
tsContent += "  incomingTracking: string[];\n";
tsContent += "};\n\n";

tsContent += "export const inventoryData: InventoryItem[] = " + JSON.stringify(cleanItems, null, 2) + ";\n\n";
tsContent += "export const summaryData = " + JSON.stringify(summary, null, 2) + ";\n\n";
tsContent += "export const activityFeed = " + JSON.stringify(activities, null, 2) + ";\n";

fs.writeFileSync(path.join(__dirname, 'src', 'lib', 'mock-data.ts'), tsContent);
