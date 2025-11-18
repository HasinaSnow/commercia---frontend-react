import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
  } from "@/components/ui/pagination"

type PaginateProps = {
  currentPage: number,
  totalPage: number,
  onPageChange: (value: number) => void
}

  export function PaginationList({currentPage, totalPage, onPageChange}: PaginateProps) {

    const prevBtn = currentPage > 1 
      ? <PaginationItem onClick={() => onPageChange(currentPage - 1)}>
          <PaginationPrevious href="#"/>
      </PaginationItem>
      : <></>

    const nextBtn = currentPage < totalPage
      ? <PaginationItem onClick={() => onPageChange(currentPage + 1)}>
          <PaginationNext href="#" />
      </PaginationItem>
      : <></>

    const page1 = <PaginationItem onClick={() => onPageChange(1)}>
          <PaginationLink href="#" isActive={currentPage == 1}>1</PaginationLink>
      </PaginationItem>

    const pageNBefore = currentPage > 2
        ?<PaginationItem onClick={() => onPageChange(currentPage - 1)}>
          <PaginationLink href="#">{currentPage - 1}</PaginationLink>
        </PaginationItem>
        : <></>

    const pageN = currentPage >= 2
      ?<PaginationItem onClick={() => onPageChange(currentPage)}>
        <PaginationLink href="#" isActive>{currentPage}</PaginationLink>
      </PaginationItem>
      : <></>

    const pageNAfter = currentPage < totalPage
      ?<PaginationItem onClick={() => onPageChange(currentPage + 1)}>
          <PaginationLink href="#">{currentPage + 1}</PaginationLink>
        </PaginationItem>
      : <></>

    const pageEllipsis = <PaginationItem>
        <PaginationEllipsis />
      </PaginationItem>

    return (
      <Pagination>
        <PaginationContent>
          {prevBtn}
          {page1}
          {currentPage > 3 ? pageEllipsis : ''}
          {pageNBefore}
          {pageN}
          {pageNAfter}
          {currentPage < totalPage - 1 ? pageEllipsis : ''}
          {nextBtn}
        </PaginationContent>
      </Pagination>
    )
  }
  