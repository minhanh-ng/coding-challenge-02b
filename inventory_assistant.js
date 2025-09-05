// Coding Challenge 02b

// Code goes here
let itemName = "USB-C Cable"
let unitCost = 3.25
let currentStock = 120
let reorderLevel = 60
let targetStock = 300
let weeklyDemand = 200
let supplierLeadTimeWeeks = 2

let weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity
let stockDeficit = Math.max(0, targetStock - currentStock)
let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0
let estimatedReorderCost = reorderQuantity * unitCost
let reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks


console.log("Item name: " + itemName)
console.log("Weeks of cover: " + weeksOfCover.toFixed(2))
console.log("Reorder now? " + reorderNow)
console.log("Recommended reorder quantity: " + reorderQuantity)
console.log("Estimated reorder cost: $" + estimatedReorderCost.toFixed(2))
