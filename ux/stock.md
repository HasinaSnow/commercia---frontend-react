onglets: inventory, stock order
# Page Inventory
## Stock reports (accordion)
### total assets
    - amount
### chart
    - total product items: number
    - horizontalBar: quantity level stock 
      - in stock, low stock, out of stock (legend)
## InventoryList
### header
    - filters:
      - search product: input
      - select categ: popover with search and suggestion
      - select supplier: popover with search and suggestion
      - stock level: in stock, low stock, out of stock (popover)
      - stock status: pending, processing
    - options: (dropdown)
      - select multiple (disabled if checkbox showed)
      - new orders
      - visible colums: id, product name, category, supplier, stock
### Table
    - cellules
      - checkbox(disabled)
      - product name
      - category
      - supplier
      - stock: 
        - stock level
        - stock status (pending, procesing)
        - horizontalBar (quantity stock)
    - [n] selectionned

# Page StockOrder
## Page StockOrderList
### BreadCrumbs: stock order list >
### header
    - filters:
      - search order id
      - select supplier: popover with search and suggestion
      - order status: pending, processing, partially received, completed
    - new orders (button)
    - options: (dropdown)
      - select multiple (disabled if checkbox showed)
      - new orders
      - delete
      - visible colums: id, status, total items, total amount
### table
    - cellules
      - checkbox(disabled)
      - id: order id
      - order: supplier name, total items, total amount
      - status:
        - order status: (pending, processing, partially received, completed)
        - horizontalBar (n/total quantity)
      - options: 
        - review details
        - edit
        - delete
    - pagination

## Page NewStockOrder
### BreadCrumbs: stock order list > new orders
### SupplierOrderCard (card)
    - card header
      - title: Supplier order list
      - subTitle: [n] supplier(s)
      - button: generate orders (dropdown)
        - all critics stock
        - only out of stock
    - card content (list)
      - SupplierOrderItem
        - left: 
          - name, total items, total amount, status items(all criticals, only out of stock)
        - right: delete button (x)
    - card footer
      - add supplier order (button)
### SupplierOrderDetailsCard (card) => role create
    - card header
      - title: New Order Details (supplier name)
      - subtitle: new(badge)
      - button: save orders
      - button options: generate product orders
        - all critics stock
        - only out of stock
    - card content (table)
      - productOrdersTable
        - cellules:
          - product (name, stock)
          - cost(number)
          - quantity ordered (input with increment/decrement button)
          - amount
    - card footer
      - left
        - button: add items
      - right
        - total amount
### ProductListBySupplier (modal)
    - modal header
      - title: Product List
      - subtitle: badge bySupplier - [supplier_name]
    - modal content:
      - ProductListTable (stock status == null)
        - cellules:
          - checkbox
          - name,
          - categ,
          - supplier,
          - stock (level, quantity)
        - pagination
    - modal footer
      - cancel
      - button: add items [n]

## Page ViewStockOrder
### BreadCrumbs: stock order list > order details
### SupplierOrderDetailsCard (card) => role show & review & edit
    - card header
      - title: View Order Details (supplier name)
      - subtitle: [badge stock order status(processing/pending/complete/partially received)] - [Supplier name]
      - button (interrupteur): check to on process / complete
      - label: check review to processing/complete order
      - button options:
        - edit (edition)
        - add items
    - card content (table)
      - productOrdersTable
        - cellules:
          - checkbox
          - product (name, stock)
          - cost(number) - [icon pen (if only checked=false)] 
          - quantity ordered (input with increment/decrement button) - [icon pen (if only checked=false)]
          - quantity delivered (input with increment/decrement button) - [icon pen if(only checked=false)]
          - amount
          - button options
            - delete (disable if checked=true)
            - view product
    - card footer
      - left
        - button: reset
        - button: partially received (n) / complete / on process / edit
      - right
        - total items
        - total amount