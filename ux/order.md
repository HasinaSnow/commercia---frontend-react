# order history
## Page CustomerOrderList
### BreadCrumbs: customer order list >
### header
    - filters
      - search order id
      - select client: popover with search and suggestion
      - order status: pending
    - options: (dropdown)
      - select multiple
      - new order
      - delete
      - visible colums: id, status(payment, order), total items, total amount,
### table
  - cellules
    - checkbox(disabled)
    - id: order id
    - order: client name, order date, total items, total amount
    - status:
      - order status: (completed, draft, cancelled)
      - payment status: unpaid, paid, partial
    - options:
      - review details
      - edit
      - delete
    - pagination

## Page NewCustomerOrder
### BreadCrumbs: customer order list > new orders
### CustomerOrderCard (card)
  - card header
    - title: New order details (customer name)
    - subtitle: new (bagde)
    - button (dropdown): save order(draft, completed)
    - button options: select multiple, delete, customer details
  - card content (table)
    - cellules
      - product (name, stock)
      - price unit.
      - quantity ordered (input with increment/decrement button)
      - amount
      - button options: delete, view product stock, select
    - card footer:
      - left button: add items
      - payement mode: cash, card, mobile money, bank transfer, voucher (bon d'achat)
      - right label: total amount [icon eye - view details]
### ProductList
  - cart