import { Button } from '@/components/ui/button'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { getProperties } from '@/data/properties'
import { getPageNumbers } from '@/firebase/server'
import { PencilIcon } from 'lucide-react'
import Link from 'next/link'

export default async function PropertiesTable({ page = 1 }: { page?: number }) {
  const currentPage = page
  const { data, totalPages } = await getProperties({
    pagination: {
      page: currentPage,
      pageSize: 2
    }
  })

  const visiblePages = await getPageNumbers(currentPage, totalPages)
  const showLeadingEllipsis = currentPage > 2 && visiblePages[0] > 1
  const showTrailingEllipsis = visiblePages[visiblePages.length - 1] < totalPages

  return (
    <>
      {!data && (
        <h1 className="text-center py-20 text-zinc-400 font-bold text-3xl">
          You have no properties
        </h1>
      )}
      {!!data && (
        <Table className="mt-5">
          <TableHeader>
            <TableRow>
              <TableHead>Address</TableHead>
              <TableHead>Listing Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map(property => {
              const addressLine = [property.address1, property.address2, property.city, property.postcode]
                .filter(addressLine => !!addressLine)
                .join(", ")

              return (
                <TableRow key={property.id}>
                  <TableCell>{addressLine}</TableCell>
                  <TableCell>{property.price}</TableCell>
                  <TableCell>{property.status}</TableCell>
                  <TableCell>View/
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/admin-dashboard/edit/${property.id}`}>
                        <PencilIcon />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={4} className="text-center">

                <Pagination>
                  <PaginationContent>
                    {currentPage > 1 && (
                      <PaginationItem>
                        <PaginationPrevious href={`/admin-dashboard?page=${currentPage - 1}`} />
                      </PaginationItem>
                    )}
                    {showLeadingEllipsis && (
                      <PaginationItem>
                        <PaginationEllipsis />
                      </PaginationItem>
                    )}

                    {visiblePages.map((pageNumber) => (
                      <PaginationItem key={pageNumber}>
                        <PaginationLink
                          href={`/admin-dashboard?page=${pageNumber}`}
                          isActive={pageNumber === currentPage}
                        >
                          {pageNumber}
                        </PaginationLink>
                      </PaginationItem>
                    ))}

                    {showTrailingEllipsis && (
                      <PaginationItem>
                        <PaginationEllipsis />
                      </PaginationItem>
                    )}
                    {currentPage < totalPages && (
                      <PaginationItem>
                        <PaginationNext href={`/admin-dashboard?page=${currentPage + 1}`} />
                      </PaginationItem>
                    )}
                  </PaginationContent>
                </Pagination>

              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      )}
    </>
  )
}