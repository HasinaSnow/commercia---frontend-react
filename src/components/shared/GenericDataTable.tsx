import { CheckedState } from "@radix-ui/react-checkbox"
import { useState } from "react"
import { Table, TableBody, TableCell, TableHeader, TableRow } from "../ui/table"
import { Checkbox } from "../ui/checkbox"
import { PaginationList } from "./PaginationList"

export type GenericTableProps<T> = {
    data: T[]
    checkable?: boolean,
    totalPage?: number,
    pagination?: boolean,
    handlePage?: (currentPage: number) => void,
    onRenderRow: (row: T) => React.ReactNode
    renderHeaders: () => React.ReactNode
    checkList?: T[],
    handleCheckList?: (checkList: T[]) => void,
  } & React.ComponentProps<'table'>

export function GenericDataTable<T extends { id: string, disabled?: boolean }>({
    data,
    checkable = false,
    pagination = true,
    totalPage = 0,
    handlePage = () => {},
    className,
    onRenderRow,
    renderHeaders,
    checkList = [],
    handleCheckList = () => {},
    ...props
  }: GenericTableProps<T>) {
    const [checkAll, setCheckAll] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)

    const handleCheckRow = (row: T) => {
      const isSelected = checkList.find((item) => item.id === row.id)
      if (isSelected) {
        handleCheckList(checkList.filter((item) => item.id !== row.id))
        setCheckAll(false)
      } else {
        const newList = [row, ...checkList]
        if (newList.length === data.length) setCheckAll(true)
          handleCheckList(newList)
      }
      return
    }

    const handleCheckAll = (checked: CheckedState) => {
      setCheckAll(!!checked)
      handleCheckList(checked ? data : [])
    }

    const isChecked = (id: string) => checkList.find((item) => item.id === id) !== undefined
    const onPagechange = (value: number) => setCurrentPage(value)

    return (
      <div className={className + " grid gap-2 px-2 w-full h-full"}>
        <Table {...props}>
          <TableHeader>
            <TableRow>
              {checkable && (
                <TableCell>
                  <Checkbox checked={checkAll} onCheckedChange={handleCheckAll} />
                </TableCell>
              )}
              {renderHeaders()}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow
                key={row.id}
                onClick={() => {
                    handleCheckRow(row)
                }}
                className="py-2.5"
              >
                {checkable && (
                  <TableCell>
                    <Checkbox
                      disabled={row.disabled ?? false }
                      checked={isChecked(row.id)}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleCheckRow(row)
                      }}
                    />
                  </TableCell>
                )}
                {onRenderRow(row)}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {
          pagination
            ? <PaginationList
              currentPage={currentPage}
              totalPage={totalPage}
              onPageChange={(value) => {
                  onPagechange(value)
                  handlePage(value)
              }} />
            : ''
        }
      </div>
    )
  }
  